import { EventEmitter, inject, Injectable, signal } from "@angular/core";
import { HomePageContent } from "../models/home-sections-model";
import { forkJoin, map, Observable, of, pipe, Subject, switchAll, switchMap, tap } from "rxjs";
import { HomeContentService } from "./home-content-service";
import { MEDIA_GENRES_FOR_ID, MOVIE_GENRES, MOVIE_HOME_GENRES, TV_GENRES, TV_HOME_GENRES } from "../../../../../core/tmdb/constants/tmdb-genres-contants";
import { NAVEGATION_OPTIONS_MENU } from "../../../../../core/menu/constants/menu-links-constants";
import { MEDIA_FILTER, MOVIE_GENRES_FILTER, TV_GENRES_FILTER } from "../constants/carousel-filter-options";

@Injectable({
    providedIn:'root'
})

export class HomeSectionsService{
    private homeContentService = inject(HomeContentService);

    navegationSubject = new Subject<'filter' | 'linkNavegation'>();

    filterSelected = signal<MEDIA_FILTER>(MEDIA_FILTER.TODOS);
    linkNavegationSelected = signal<NAVEGATION_OPTIONS_MENU>(NAVEGATION_OPTIONS_MENU.HOME)


    private findContentForLinkAndFilter = this.navegationSubject.pipe(
        switchMap(typeOption => {
            if(typeOption == 'linkNavegation'){
                switch(this.linkNavegationSelected()){
                case NAVEGATION_OPTIONS_MENU.HOME:

                return this.findLinkHome();

                case NAVEGATION_OPTIONS_MENU.MOVIE:
                return this.findLinkMovie();

                default:
                return this.findLinkSerie();
            }
            }else{
                if(this.filterSelected() == MEDIA_FILTER.TODOS){
                    return this.findWhithFilterAll(this.homeContentService.optionMenuSelected())
                }

                switch(this.homeContentService.optionMenuSelected()){
                    case NAVEGATION_OPTIONS_MENU.HOME:
                        return this.findLinkHomeWhithFilter(this.filterSelected());

                    case NAVEGATION_OPTIONS_MENU.MOVIE:
                        return this.findLinkMovieWhithFilter(this.filterSelected());
                    
                    default:
                        return this.findLinkSerieWhithFilter(this.filterSelected())
                }
            

            
            }
        })
    ).subscribe({next: response => {    
        this.homePageContent.set(response);
        console.log(response)
        this.hasReceivedContent.set(true)
    }})

    
    homePageContent = signal<HomePageContent>({
        populares:[],
        movies:[],
        series: []
    });
    
    hasReceivedContent = signal<boolean>(false);
  

    //Metodos lógica links de navegações
    private findLinkHome(){
        const series = this.allSeriesForGenre(TV_HOME_GENRES);

        const populares = this.allPopulares();

        const movies = this.allMoviesForGenre(MOVIE_HOME_GENRES);



        return forkJoin({populares, movies, series}).pipe(
            map(data => {
                return {
                    populares: data.populares[0],
                    movies: data.movies,
                    series: data.series
                }
            })
        )
    }

    private findLinkMovie(){

        const populares = this.allPopulares('movie');

        const movies = this.allMoviesForGenre(MOVIE_GENRES);

      
        return forkJoin({populares, movies}).pipe(
            map(data => {
                return {
                    populares: data.populares[0],
                    movies: data.movies,
                    series: []
                }
            })
        )
    }

    private findLinkSerie(){
        
        const populares = this.allPopulares('tv');
        const series = this.allSeriesForGenre(TV_GENRES);


        
        return forkJoin({populares, series}).pipe(
            map(data => {
                return {
                    populares: data.populares[0],
                    movies: [],
                    series: data.series
                }
            })
        )
    }


    //Metodos Logica de FILTRO
    private findLinkHomeWhithFilter(filter: MEDIA_FILTER){
        const series = this.seriesBySpecificGenre(TV_GENRES_FILTER[filter]);

        const populares = this.allPopulares();

        const movies = this.movieBySpecificGenre(MOVIE_GENRES_FILTER[filter]);

        
        return forkJoin({populares, movies, series}).pipe(
            map(data => {
                return {
                    populares: data.populares[0],
                    movies: data.movies,
                    series: data.series
                }
            } )
        )
    }

    private findLinkMovieWhithFilter(filter: MEDIA_FILTER){
        const populares = this.allPopulares();

        const movies = this.movieBySpecificGenre(MOVIE_GENRES_FILTER[filter]);

        
        return forkJoin({populares, movies}).pipe(
            map(data => {
                return {
                    populares: data.populares[0],
                    movies: data.movies,
                    series: []
                }
            })
        )
    }

    private findLinkSerieWhithFilter(filter: MEDIA_FILTER){
        const series = this.seriesBySpecificGenre(TV_GENRES_FILTER[filter]);

        const populares = this.allPopulares();


        
        return forkJoin({populares, series}).pipe(
            map(data => {
                return {
                    populares: data.populares[0],
                    movies: [],
                    series: data.series
                }
            })
        )
    }

    private findWhithFilterAll(menuNavegationSelected: NAVEGATION_OPTIONS_MENU ){
        if(menuNavegationSelected == NAVEGATION_OPTIONS_MENU.HOME){
            return this.findLinkHome();
        }else if(menuNavegationSelected == NAVEGATION_OPTIONS_MENU.MOVIE){
            return this.findLinkMovie();
        }else{
            return this.findLinkSerie();
        }
    }


    //Metodos privados
    private allSeriesForGenre(enumGenre: typeof TV_GENRES | typeof TV_HOME_GENRES){
        return forkJoin(
                Object.entries(enumGenre).filter(([key]) => isNaN(Number(key)))
                .map(([genre, id]) => {
                    return this.homeContentService.getAllForSpecificGenreToSerie(Number(id), 1).pipe(
                        map(response => {
                            return {
                                genre: MEDIA_GENRES_FOR_ID[id],
                                content: response.results
                            }
                        })
                    )
                })
        )
    }

    private allMoviesForGenre(enumGenre: typeof MOVIE_GENRES | typeof MOVIE_HOME_GENRES){
        return forkJoin(
                Object.entries(enumGenre).filter(([key]) => isNaN(Number(key)))
                .map(([genre, id]) => {
                    return this.homeContentService.getAllForSpecificGenreToMovie(Number(id), 1).pipe(
                        map(response => {
                            return {
                                genre: MEDIA_GENRES_FOR_ID[id],
                                content: response.results
                            }
                        })
                    )
                }
            ))
    }

    private allPopulares(typeMedia: 'movie' | 'tv' | null = null ){
        return forkJoin(
            this.homeContentService.getPopulares(typeMedia)
        );
    }


    private seriesBySpecificGenre(genre: TV_GENRES,  page: number = 1){
        return forkJoin(this.homeContentService.getAllForSpecificGenreToSerie(genre, page).pipe(
            map(serie => {
                return {
                    genre: MEDIA_GENRES_FOR_ID[genre],
                    content: serie.results
                }
            })
        ))
    }

    private movieBySpecificGenre(genre: MOVIE_GENRES, page: number = 1){
        return forkJoin( this.homeContentService.getAllForSpecificGenreToMovie(genre, page).pipe(
            map(movie => {
                return {
                    genre: MEDIA_GENRES_FOR_ID[genre],
                    content: movie.results
                }
            })
        ))
    }

}









