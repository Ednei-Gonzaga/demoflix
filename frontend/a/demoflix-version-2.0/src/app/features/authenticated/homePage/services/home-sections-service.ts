import { inject, Injectable, signal } from "@angular/core";
import { HomePageContent } from "../models/home-sections-model";
import { catchError, forkJoin, map, Subject, switchMap, tap } from "rxjs";
import { HomeContentService } from "./home-content-service";
import { MOVIE_GENRES, MOVIE_HOME_GENRES, TV_GENRES, TV_HOME_GENRES } from "../../../../../core/tmdb/constants/tmdb-genres-contants";
import { NAVEGATION_OPTIONS_MENU } from "../../../../../core/menu/constants/menu-links-constants";

@Injectable({
    providedIn:'root'
})

export class HomeSectionsService{
    private homeContentService = inject(HomeContentService);

    homePageContent = signal<HomePageContent>({
        populares: [],
        movies: [{genre: '', content:[]}],
        series:[{genre: '', content:[]}]
    });








    navigationSubject = new Subject<NAVEGATION_OPTIONS_MENU>();



    home = this.navigationSubject.pipe(
        switchMap(option => {
            
            switch(option){

                case NAVEGATION_OPTIONS_MENU.HOME:
                return this.findLinkHome();

                case NAVEGATION_OPTIONS_MENU.MOVIE:
                return this.findLinkMovie();

                default:
                return this.findLinkSerie();
        
            }




        })
    )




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
        const series = this.allSeriesForGenre(TV_GENRES);

        const populares = this.allPopulares('tv');


        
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













    //Metodos privados
    private allSeriesForGenre(enumGenre: typeof TV_GENRES | typeof TV_HOME_GENRES){
        return forkJoin(
                Object.entries(enumGenre).filter(([key]) => isNaN(Number(key)))
                .map(([genre, id]) => {
                    return this.homeContentService.getAllForSpecificGenreToSerie(Number(id), 1).pipe(
                        map(response => {
                            return {
                                genre: genre,
                                content: response.results
                            }
                        }),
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
                                genre: genre,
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


}









