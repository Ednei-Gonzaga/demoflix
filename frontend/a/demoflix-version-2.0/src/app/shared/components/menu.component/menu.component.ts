import { Component, inject } from '@angular/core';
import { LogoComponent } from '../logo.component/logo.component';
import { iconDelete, iconGoOut, iconSearch, iconSettings } from './constants/icons.menu';
import { iconUser } from '../../../../environments/environments-icons';

@Component({
  selector: 'app-menu-component',
  imports: [LogoComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
  protected iconSearch: string = iconSearch;
protected iconSettings: string = iconSettings;
protected iconUser: string = iconUser;
protected iconDelete: string = iconDelete;
protected iconGoOut: string = iconGoOut;
}
