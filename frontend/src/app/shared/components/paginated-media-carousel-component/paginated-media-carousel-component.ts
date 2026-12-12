import { Component, Input, input } from '@angular/core';
import { CardPaginationComponent } from '../card-pagination-component/card-pagination-component';
import { MediaCardComponent } from '../media-card-component/media-card-component';
import { TMDBMediaResume } from '../../../../core/tmdb/models/responses/tmdb-media-model';

@Component({
  selector: 'app-paginated-media-carousel-component',
  imports: [CardPaginationComponent, MediaCardComponent],
  templateUrl: './paginated-media-carousel-component.html',
  styleUrl: './paginated-media-carousel-component.css',
})
export class PaginatedMediaCarouselComponent {
  @Input() dataMediaCarousel: TMDBMediaResume[] = [];
}
