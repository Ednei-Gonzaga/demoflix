import { Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, Output, signal } from '@angular/core';

import { ButtonFilterCostumComponent } from './components/button-filter-costum-component/button-filter-costum-component';
import { DataFilterButton } from '../../models/carousel-filter-button-model';
import { MEDIA_GENRES_FOR_ID} from '../../../../../../core/tmdb/constants/tmdb-genres-contants';
import { LINK_ICON_FILTER, MEDIA_FILTER } from '../../constants/carousel-filter-options';

@Component({
  selector: 'app-carousel-filter-options-component',
  imports: [ButtonFilterCostumComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './carousel-filter-options-component.html',
  styleUrl: './carousel-filter-options-component.css',
})
export class CarouselFilterOptionsComponent {




protected dataCarouselFilterButton = signal<DataFilterButton[]>([
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.TODOS]}`, TMDBGenre: MEDIA_FILTER.TODOS, title: 'todos', isSelected: true},
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.ACAO]}`, TMDBGenre: MEDIA_FILTER.ACAO, title: MEDIA_GENRES_FOR_ID[28], isSelected: false},
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.ANIMACAO]}`, TMDBGenre: MEDIA_FILTER.ANIMACAO, title: MEDIA_GENRES_FOR_ID[16], isSelected: false},
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.COMEDIA]}`, TMDBGenre: MEDIA_FILTER.COMEDIA, title: MEDIA_GENRES_FOR_ID[35], isSelected: false },
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.CRIME]}`, TMDBGenre: MEDIA_FILTER.CRIME, title: MEDIA_GENRES_FOR_ID[80], isSelected: false },
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.DRAMA]}`, TMDBGenre: MEDIA_FILTER.DRAMA, title: MEDIA_GENRES_FOR_ID[18], isSelected: false },
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.FAMILIA]}`, TMDBGenre: MEDIA_FILTER.FAMILIA, title: MEDIA_GENRES_FOR_ID[10751], isSelected: false },
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.INFANTIL]}`, TMDBGenre: MEDIA_FILTER.INFANTIL, title: MEDIA_GENRES_FOR_ID[10762], isSelected: false },
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.MISTERIO]}`, TMDBGenre: MEDIA_FILTER.MISTERIO, title: MEDIA_GENRES_FOR_ID[9648], isSelected: false },
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.FANTASIA]}`, TMDBGenre: MEDIA_FILTER.FANTASIA, title: MEDIA_GENRES_FOR_ID[10765], isSelected: false },
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.FICCAO_CIENTIFICA]}`, TMDBGenre: MEDIA_FILTER.FICCAO_CIENTIFICA, title: MEDIA_GENRES_FOR_ID[878], isSelected: false },
  { iconLink: `${LINK_ICON_FILTER[MEDIA_FILTER.DOCUMENTARIO]}`, TMDBGenre: MEDIA_FILTER.DOCUMENTARIO, title: MEDIA_GENRES_FOR_ID[99], isSelected: false },
]);

@Output() tmdbGenre = new EventEmitter<MEDIA_FILTER>();

protected emitTmdbGenre(genre: MEDIA_FILTER){
  const newDataCarousel = this.dataCarouselFilterButton().map(data => {
    if(data.TMDBGenre === genre){
        return {
          ...data,
          isSelected: true
        };
      }
      else{
        return {
          ...data,
          isSelected: false
        };
      }

    })

  this.dataCarouselFilterButton.set(newDataCarousel);

  this.tmdbGenre.emit(genre);
}


}
