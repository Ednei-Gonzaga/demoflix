import { TMDBCollection, TMDBGenre, TMDBMedia, TMDBProductionCompany, TMDBProductionCountry, TMDBSpokenLanguage } from "./tmdb-media-model";

export class TMDBMovie extends TMDBMedia {
  title!: string;
  original_title!: string;
  release_date!: string;
  video!: boolean;
}

export interface TMDBMovieDetails extends TMDBMedia{
    belongs_to_collection: TMDBCollection | null;
    budget: number;
    genres: TMDBGenre[];
    homepage: string | null;
    imdb_id: string | null;
    origin_country: string[];
    original_title: string;
    production_companies: TMDBProductionCompany[];
    production_countries: TMDBProductionCountry[];
    release_date: string;
    revenue: number;
    runtime: number | null;
    spoken_languages: TMDBSpokenLanguage[];
    status: string;
    tagline: string | null;
    title: string;
    video: boolean;
    softcore: boolean;
}