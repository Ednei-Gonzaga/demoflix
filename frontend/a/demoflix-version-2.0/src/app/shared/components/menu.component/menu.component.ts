import { Component, inject } from '@angular/core';
import { LogoComponent } from '../logo.component/logo.component';
import { iconDelete, iconGoOut, iconSearch, iconSettings } from './constants/icons.menu';
import { iconUser } from '../../../../environments/environments-icons';
import { SearchMovieComponent } from './components/search.movie.component/search.movie.component';
import { LinkNavegationComponent } from './components/link.navegation.component/link.navegation.component';

@Component({
  selector: 'app-menu-component',
  imports: [LogoComponent, SearchMovieComponent, LinkNavegationComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
protected iconSettings: string = iconSettings;
protected iconUser: string = iconUser;
protected iconDelete: string = iconDelete;
protected iconGoOut: string = iconGoOut;
}
