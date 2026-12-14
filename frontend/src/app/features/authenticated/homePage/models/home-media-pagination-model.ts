import { TMDBMediaResume, TMDBPageable } from "../../../../../core/tmdb/models/responses/tmdb-media-model";

export interface HomePageMediaPagination{
   genre: string,
   content: TMDBPageable<TMDBMediaResume>
}

