import { Component, signal } from '@angular/core';
import { iconSearch } from '../../constants/icons.menu';
import { NgClass } from '../../../../../../../node_modules/@angular/common';
import { iconClose } from '../../../../../../environments/environments-icons';

@Component({
  selector: 'app-search-movie-component',
  imports: [NgClass],
  templateUrl: './search.movie.component.html',
  styleUrl: './search.movie.component.css',
})
export class SearchMovieComponent {
  protected iconSearch: string = iconSearch;
  protected iconClose: string = iconClose;

  protected isCompleteSearch = signal(false);

  protected thisOpenFieldSearch = signal(false);

  protected alterDisplayFieldSearch(): void {
    this.thisOpenFieldSearch.set(!this.thisOpenFieldSearch());
  }


}
