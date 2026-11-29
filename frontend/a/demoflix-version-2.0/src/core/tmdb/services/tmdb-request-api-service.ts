import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { TMDBMovie, TMDBMovieDetails } from "../models/responses/tmdb-movies-model";
import { serverBackend } from "../../../environments/addess.url.api";
import { TMDBSerieDetails, TMDBSeries } from "../models/responses/tmdb-series-model";
import { TMDBPageable } from "../models/responses/tmdb-media-model";
import { TMDBVideoResponse } from "../models/responses/tmdb-video-model";
import { TMDBCredits } from "../models/responses/tmdb-cast-model";

@Injectable({
    providedIn: 'root'
})
export class TMDBRequestApiService {
    private http = inject(HttpClient);


    getPopularMovies(): Observable<TMDBPageable<TMDBMovie>> {
        return this.http.get<TMDBPageable<TMDBMovie>>(serverBackend + "/tmdb/populares/movie");
    };

    getPopularSeries(): Observable<TMDBPageable<TMDBSeries>> {
        return this.http.get<TMDBPageable<TMDBSeries>>(serverBackend + "/tmdb/populares/tv")
    };

    getTrailerMovieOrSerie(typeMedia: 'movie' | 'tv', id: number): Observable<TMDBVideoResponse> {
        return this.http.get<TMDBVideoResponse>(serverBackend + `/tmdb/trailer/${typeMedia}/${id}`);
    }

    getAllForSpecificGenreToMovie(typeGenre: number, page: number ): Observable<TMDBPageable<TMDBMovie>> {
         return this.http.get<TMDBPageable<TMDBMovie>>(serverBackend +  `/tmdb/discover/movie/${typeGenre}/${page}`);
    }


    getAllForSpecificGenreToSerie(typeGenre: number, page: number ): Observable<TMDBPageable<TMDBSeries>> {
         return this.http.get<TMDBPageable<TMDBSeries>>(serverBackend +  `/tmdb/discover/tv/${typeGenre}/${page}`);
    }

    getDetailsMovie(id: number ): Observable<TMDBMovieDetails>{
        return this.http.get<TMDBMovieDetails>(serverBackend + `/tmdb/detalhes/movie/${id}`)
    }

     getDetailsSerie(id: number ): Observable<TMDBSerieDetails>{
        return this.http.get<TMDBSerieDetails>(serverBackend + `/tmdb/detalhes/tv/${id}`);
    }

    getCastMovieOrSerie(typeMedia: 'movie' | 'tv', id: number): Observable<TMDBCredits>{
        return this.http.get<TMDBCredits>(serverBackend + `/tmdb/elenco/${typeMedia}/${id}`);
    }
}