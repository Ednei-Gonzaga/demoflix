import { TMDBGenre, TMDBMedia, TMDBProductionCompany, TMDBProductionCountry, TMDBSpokenLanguage } from "./tmdb-media-model";

export class TMDBSeries extends TMDBMedia {
  name!: string;
  original_name!: string;
  first_air_date!: string;
  origin_country!: string[];
}


//Para buscar Detahes

export interface TMDBCreator {
    id: number;
    credit_id: string;
    name: string;
    original_name: string;
    gender: number;
    profile_path: string | null;
}

export interface TMDBEpisode {
    id: number;
    name: string;
    overview: string;
    vote_average: number;
    vote_count: number;
    air_date: string | null;
    episode_number: number;
    episode_type: string;
    production_code: string;
    runtime: number | null;
    season_number: number;
    show_id: number;
    still_path: string | null;
}

export interface TMDBNetwork {
    id: number;
    logo_path: string | null;
    name: string;
    origin_country: string;
}

export interface TMDBSeason {
    air_date: string | null;
    episode_count: number;
    id: number;
    name: string;
    overview: string;
    poster_path: string | null;
    season_number: number;
    vote_average: number;
}

export interface TMDBSerieDetails extends TMDBMedia{
    created_by: TMDBCreator[];
    episode_run_time: number[];
    first_air_date: string;
    genres: TMDBGenre[];
    homepage: string | null;
    in_production: boolean;
    languages: string[];
    last_air_date: string | null;
    last_episode_to_air: TMDBEpisode | null;
    name: string;
    networks: TMDBNetwork[];
    number_of_episodes: number;
    number_of_seasons: number;
    origin_country: string[];
    original_name: string;
    production_companies: TMDBProductionCompany[];
    production_countries: TMDBProductionCountry[];
    seasons: TMDBSeason[];
    spoken_languages: TMDBSpokenLanguage[];
    status: string;
    tagline: string | null;
    type: string;
}