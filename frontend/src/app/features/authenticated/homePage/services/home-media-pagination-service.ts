import { inject, Injectable, signal } from "@angular/core";
import { HomeContentService } from "./home-content-service";
import { forkJoin, map } from "rxjs";
import { TV_GENRES, MEDIA_GENRES_FOR_ID, MOVIE_GENRES } from "../../../../../core/tmdb/constants/tmdb-genres-contants";
import { HomePageMediaPagination } from "../models/home-media-pagination-model";


@Injectable({
    providedIn: 'root'
})

export class HomeMediaPaginationService {
    private homeContentService = inject(HomeContentService);


    dataHomeMediaPagination = signal<HomePageMediaPagination>({
        genre: '',
        content: {
            page: 1,
            results: [],
            total_pages: 1,
            total_results: 1
        }
    })

    hasDataMediaPagination = signal<boolean>(false);



    seriesByGenrePagination(genre: TV_GENRES, page: number = 1) {
        this.hasDataMediaPagination.set(false);

        this.homeContentService.getAllForSpecificGenreToSerie(genre, page).pipe(
            map(serie => {
                return {
                    genre: MEDIA_GENRES_FOR_ID[genre],
                    content: serie
                }
            })
        ).subscribe({
            next: response => {
                this.dataHomeMediaPagination.set(response);
                this.hasDataMediaPagination.set(true);
            }
        })

    }

    movieByGenrePagination(genre: MOVIE_GENRES, page: number = 1) {
        this.hasDataMediaPagination.set(false);

        this.homeContentService.getAllForSpecificGenreToMovie(genre, page).pipe(
            map(movie => {
                return {
                    genre: MEDIA_GENRES_FOR_ID[genre],
                    content: movie
                }
            })
        ).subscribe({
            next: response => {
                this.dataHomeMediaPagination.set(response);
                this.hasDataMediaPagination.set(true);
            }
        })
    }


}