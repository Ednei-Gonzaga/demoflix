import { TMDBCastResume } from "./tmdb-cast-model";
import { TMDBVideo } from "./tmdb-video-model";

export abstract class TMDBMedia {
  adult!: boolean;
  backdrop_path!: string | null;
  genre_ids!: number[];
  id!: number;
  original_language!: string;
  overview!: string;
  popularity!: number;
  poster_path!: string | null;
  vote_average!: number;
  vote_count!: number;
}

export interface TMDBPageable<T>{
  page: number,
  results: T[],
  total_pages: number,
  total_results: number
} 

export interface TMDBMediaResume{
  id: number | null, 
  title: string | null,
  releaseDate: string | null,
  mainGenre: string | number | null,
  voteAverange: number | null,
  imgBackdropPath: string | null
  imgPosterPath: string | null,
  typeMedia: string,
  overview: string | null
}


export interface T3dagygsayxgsa{
  id: number | null, 
  title: string | null,
  releaseDate: string | null,
  duration: string | null,
  ageRating: number | null,
  trailer: TMDBVideo[] | null,
  mainGenre: string | null,
  voteAverange: number | null,
  imgBackgroundLink: string | null,
  typeMedia: string,
  casts: TMDBCastResume[]
}

//Para construção busca detalhes
export interface TMDBGenre {
    id: number;
    name: string;
}

export interface TMDBProductionCompany {
    id: number;
    logo_path: string | null;
    name: string;
    origin_country: string;
}

export interface TMDBProductionCountry {
    iso_3166_1: string;
    name: string;
}

export interface TMDBSpokenLanguage {
    english_name: string;
    iso_639_1: string;
    name: string;
}

export interface TMDBCollection {
    id: number;
    name: string;
    poster_path: string | null;
    backdrop_path: string | null;
}