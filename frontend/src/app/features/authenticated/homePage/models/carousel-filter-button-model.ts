import { MEDIA_FILTER } from "../constants/carousel-filter-options";

export interface DataFilterButton{
    iconLink: string,
    TMDBGenre: MEDIA_FILTER,
    title: string,
    isSelected: boolean
}