import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TMDBMediaResume } from '../../../../core/tmdb/models/responses/tmdb-media-model';

@Component({
  selector: 'app-media-card-component',
  imports: [DatePipe, DecimalPipe],
  templateUrl: './media-card-component.html',
  styleUrl: './media-card-component.css',
})
export class MediaCardComponent {
  dataCard = input<TMDBMediaResume>({
  id: 1, 
  title:"",
  releaseDate:"",
  mainGenre: '',
  voteAverange: 1,
  imgBackdropPath:"",
  imgPosterPath:"",
  typeMedia: '',
  overview:""
  });

}
