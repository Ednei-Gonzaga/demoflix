import { Component, signal } from '@angular/core';
import { iconSearch } from '../../constants/icons.menu';
import { NgClass } from '../../../../../../../node_modules/@angular/common';
import { iconClose } from '../../../../../../environments/environments-icons';
import { ButtonOnlyOneIconeComponent } from '../../../button.only.one.icone.component/button.only.one.icone.component';

@Component({
  selector: 'app-search-movie-component',
  imports: [NgClass, ButtonOnlyOneIconeComponent],
  templateUrl: './search.movie.component.html',
  styleUrl: './search.movie.component.css',
})
export class SearchMovieComponent {
  protected dataButtonOnlyIcon = [
    {
      srcImg: iconSearch,
      widthImg: "w-7"
    },
    {
      srcImg: iconClose,
      widthImg: "w-7"
    },

  ]
  protected isCompleteSearch = signal(false);

  protected thisOpenFieldSearch = signal(false);

  protected alterDisplayFieldSearch(): void {
    this.thisOpenFieldSearch.set(!this.thisOpenFieldSearch());
  }



}
