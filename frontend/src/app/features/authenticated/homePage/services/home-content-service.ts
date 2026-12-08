import { inject, Injectable, signal } from "@angular/core";
import { TMDBRequestApiService } from "../../../../../core/tmdb/services/tmdb-request-api-service";
import { forkJoin, map, Observable, of, switchMap, tap } from "rxjs";
import { TMDBMediaResume, TMDBPageable } from "../../../../../core/tmdb/models/responses/tmdb-media-model";
import { TMDBMovie } from "../../../../../core/tmdb/models/responses/tmdb-movies-model";
import {  TMDBSeries } from "../../../../../core/tmdb/models/responses/tmdb-series-model";
import { urlServerImageTMDB } from "../../../../../environments/tmdb-constants";
import { MEDIA_GENRES_FOR_ID } from "../../../../../core/tmdb/constants/tmdb-genres-contants";
import { MEDIA_FILTER } from "../constants/carousel-filter-options";
import { NAVEGATION_OPTIONS_MENU } from "../../../../../core/menu/constants/menu-links-constants";

@Injectable({
    providedIn: 'root'
})
export class HomeContentService {
    private tmdbRequestApiService = inject(TMDBRequestApiService);

    optionMenuSelected = signal<NAVEGATION_OPTIONS_MENU>(NAVEGATION_OPTIONS_MENU.HOME);

    optionFilterButtonSelect = signal<MEDIA_FILTER>(MEDIA_FILTER.TODOS);


    getPopulares(typeList: 'tv' | 'movie' | null = null): Observable<TMDBMediaResume[]> {
        switch (typeList) {
            case 'movie':
                return this.getPopularMovie().pipe(
                    map(movies => {
                        return movies.slice(0, 15)
                    })
                )


            case 'tv':
                return this.getPopularSerie().pipe(
                    map(series => {
                        return series.slice(0, 15)
                    })
                )


            default:
                return forkJoin({
                    movies: this.getPopularMovie(),
                    series: this.getPopularSerie()
                }).pipe(
                    map(data => {
                        return [
                            ...data.movies.slice(0, 10),
                            ...data.series.slice(0, 10)
                        ]
                    })
                )

        }


    }


    getAllForSpecificGenreToMovie(genre: number, page: number): Observable<TMDBPageable<TMDBMediaResume>> {
        return this.tmdbRequestApiService.getAllForSpecificGenreToMovie(genre, page).pipe(
            switchMap(pageable => {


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


    getAllForSpecificGenreToSerie(genre: number, page: number): Observable<TMDBPageable<TMDBMediaResume>> {
        return this.tmdbRequestApiService.getAllForSpecificGenreToSerie(genre, page).pipe(

            switchMap(pageable => {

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
    private getPopularMovie(): Observable<TMDBMediaResume[]> {
        return this.tmdbRequestApiService.getPopularMovies().pipe(
            switchMap(popularMovies => {

                const movieResume = popularMovies.results.map(movie => {
                    return this.convertMovieInResume(movie);
                })


                return forkJoin(movieResume)
            })
        );
    }

    private getPopularSerie(): Observable<TMDBMediaResume[]> {
        return this.tmdbRequestApiService.getPopularSeries().pipe(
            switchMap(series => {

                const serieResume = series.results.map(serie => {
                    return this.convertSerieInResume(serie);
                });


                return forkJoin(serieResume);

            })
        )
    }


    private convertMovieInResume(movie: TMDBMovie): Observable<TMDBMediaResume> {
        return of({
            id: movie.id,
            title: movie.title,
            releaseDate: movie.release_date,
            mainGenre: MEDIA_GENRES_FOR_ID[movie.genre_ids[0]],
            voteAverange: movie.vote_average,
            imgBackdropPath: urlServerImageTMDB +  movie.backdrop_path,
            imgPosterPath: urlServerImageTMDB + movie.poster_path,
            typeMedia: 'Filme',
            overview: movie.overview
        })
    }



    private convertSerieInResume(serie: TMDBSeries): Observable<TMDBMediaResume> {
        return of({
            id: serie.id,
            title: serie.name,
            releaseDate: serie.first_air_date,
            mainGenre: MEDIA_GENRES_FOR_ID[serie.genre_ids[0]],
            voteAverange: serie.vote_average,
             imgBackdropPath: urlServerImageTMDB + serie.backdrop_path,
            imgPosterPath: urlServerImageTMDB + serie.poster_path,
            typeMedia: 'Série',
            overview: serie.overview
        })
    }


}