import { TMDBMediaResume } from "../../../../../core/tmdb/models/responses/tmdb-media-model";


export interface HomePageContent{
    populares: TMDBMediaResume[];
    movies: {genre: string, content: TMDBMediaResume[]} [];
    series: {genre: string, content: TMDBMediaResume[]} [];
}

