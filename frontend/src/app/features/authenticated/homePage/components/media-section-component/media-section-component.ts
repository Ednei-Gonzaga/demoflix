import { Component, CUSTOM_ELEMENTS_SCHEMA, input } from '@angular/core';
import { MediaCardComponent } from '../../../../../shared/components/media-card-component/media-card-component';
import { TextArrowButtonComponent } from '../../../../../shared/components/text-arrow-button-component/text-arrow-button-component';
import { TMDBMediaResume } from '../../../../../../core/tmdb/models/responses/tmdb-media-model';

@Component({
  selector: 'app-media-section-component',
  imports: [MediaCardComponent, TextArrowButtonComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './media-section-component.html',
  styleUrl: './media-section-component.css',
})
export class MediaSectionComponent {
dataCarouselCardMedia = input.required<{genre: string, content: TMDBMediaResume[]}>();

typeSection = input.required<'tv' | 'movie'>();

protected dataButtonTextArrow: {title: string, type: 'right'|'left'} = {title: 'Ver mais', type: 'right'};


}
