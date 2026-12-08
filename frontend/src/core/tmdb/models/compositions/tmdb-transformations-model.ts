import {  TMDBCredits } from "../responses/tmdb-cast-model";
import { TMDBVideoResponse } from "../responses/tmdb-video-model";

export interface TMDBMediaCollection<T> {
  details: T;
  trailer: TMDBVideoResponse;
  credits: TMDBCredits
}