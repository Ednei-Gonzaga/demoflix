import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DataFilterButton } from '../../../../models/carousel-filter-button-model';
import { MEDIA_FILTER } from '../../../../constants/carousel-filter-options';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-button-filter-costum-component',
  imports: [NgClass],
  templateUrl: './button-filter-costum-component.html',
  styleUrl: './button-filter-costum-component.css',
})
export class ButtonFilterCostumComponent {

  @Input() dataInput: DataFilterButton = {
    title: "Terror",
    iconLink: "",
    TMDBGenre: MEDIA_FILTER.ACAO,
    isSelected: false
  }

  protected colorButtonSelected: "67E8F9" = "67E8F9";
  protected colorButtonDefault: "737373" = "737373";

  @Output() tmdbGenre = new EventEmitter<MEDIA_FILTER>();

  protected emitTmdbGenre(){
    this.tmdbGenre.emit(this.dataInput.TMDBGenre);
  }

}
