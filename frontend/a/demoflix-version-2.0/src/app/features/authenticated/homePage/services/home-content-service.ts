import { computed, inject, Injectable, signal } from "@angular/core";
import { TMDBRequestApiService } from "../../../../../core/tmdb/services/tmdb-request-api-service";
import { exhaustMap, forkJoin, map, Observable, of, switchMap, tap } from "rxjs";
import { TMDBMediaResume, TMDBPageable } from "../../../../../core/tmdb/models/responses/tmdb-media-model";
import { TMDBMediaCollection } from "../../../../../core/tmdb/models/compositions/tmdb-transformations-model";
import { TMDBMovie, TMDBMovieDetails } from "../../../../../core/tmdb/models/responses/tmdb-movies-model";
import { TMDBSerieDetails, TMDBSeries } from "../../../../../core/tmdb/models/responses/tmdb-series-model";

@Injectable({
    providedIn: 'root'
})
export class HomeContentService{
    private tmdbRequestApiService = inject(TMDBRequestApiService);

    optionMenuSelected = signal<'home'| 'movie' | 'tv' | 'favorite'>('home');                 
    
    getPopulares(typeList: 'tv' | 'movie' | null = null): Observable<TMDBMediaResume[]>{
        switch(typeList){
            case 'movie':
                return this.getPopularMovie().pipe(
                    map(movies => {
                        return movies.slice(0,15)
                    })
                )


            case 'tv':
                return this.getPopularMovie().pipe(
                    map(series => {
                        return series.slice(0,15)
                    })
                )


            default:
                return forkJoin({
                    movies: this.getPopularMovie(),
                    series: this.getPopularSerie()
                }).pipe(
                    map(data => {
                    return [
                        ...data.movies.slice(0,10),
                        ...data.series.slice(0,10)
                ]
            })
        )

        }

        
    }


    getAllForSpecificGenreToMovie(genre: number, page: number): Observable<TMDBPageable<TMDBMediaResume>>{
        return this.tmdbRequestApiService.getAllForSpecificGenreToMovie(genre, page).pipe(
            exhaustMap(pageable => {
                
                
                const movieResume = pageable.results.map(movie => {
                    return this.convertMovieInResume(movie);
                })

                
                return forkJoin(movieResume).pipe(
                    map(movie => {
                        return {
                            ...pageable,
                            results: movie
                        }
                    })
                )



            })
        );
    }

    
    getAllForSpecificGenreToSerie(genre: number, page: number): Observable<TMDBPageable<TMDBMediaResume>>{
        console.log("Metodo inicado aqui")
        return this.tmdbRequestApiService.getAllForSpecificGenreToSerie(genre, page).pipe(
            
            exhaustMap(pageable => {

                const serieResume = pageable.results.map(serie => {
                    return this.convertSerieInResume(serie);
                })

                return forkJoin(serieResume).pipe(
                    map(serie => {
                        return {
                            ...pageable,
                            results: serie
                        }
                    })
                )

            })
        );
    }





















    //Metodos privados
    private getPopularMovie(): Observable<TMDBMediaResume[]>{
         return this.tmdbRequestApiService.getPopularMovies().pipe(
            exhaustMap(popularMovies => {
                
                const movieResume = popularMovies.results.map(movie => {
                    return this.convertMovieInResume(movie);
                })

                return forkJoin(movieResume)
            })
        );
    }

    private getPopularSerie(): Observable<TMDBMediaResume[]>{
        return this.tmdbRequestApiService.getPopularSeries().pipe(
            exhaustMap(series => {
                
                const serieResume = series.results.map(serie => {
                    return this.convertSerieInResume(serie);
                });


                return forkJoin(serieResume);
            
            })
        )
    }









    private convertMovieInResume(movie: TMDBMovie): Observable<TMDBMediaResume>{
        return of({
                    id: movie.id , 
                    title: movie.title,
                    releaseDate: movie.release_date,
                    mainGenre: movie.genre_ids[0],
                    voteAverange: movie.vote_average,
                    imgBackgroundLink: movie.poster_path,
                    typeMedia: 'Filme',
                    overview: movie.overview
               } )
    }



    private convertSerieInResume(serie: TMDBSeries): Observable<TMDBMediaResume>{
        return of({
                    id: serie.id , 
                    title: serie.name,
                    releaseDate: serie.first_air_date,
                    mainGenre: serie.genre_ids[0],
                    voteAverange: serie.vote_average,
                    imgBackgroundLink: serie.poster_path,
                    typeMedia: 'Filme',
                    overview: serie.overview
               })
    }


    }