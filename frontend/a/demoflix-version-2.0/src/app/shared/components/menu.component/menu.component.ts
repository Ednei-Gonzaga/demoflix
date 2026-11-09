import { Component, inject } from '@angular/core';
import { LogoComponent } from '../logo.component/logo.component';
import { iconDelete, iconGoOut, iconSearch, iconSettings } from './constants/icons.menu';
import { iconUser } from '../../../../environments/environments-icons';
import { SearchMovieComponent } from './components/search.movie.component/search.movie.component';
import { LinkNavegationComponent } from './components/link.navegation.component/link.navegation.component';
import { ButtonRigthCustomComponent } from './components/button.rigth.custom.component/button.rigth.custom.component';
import { NgClass } from '../../../../../node_modules/@angular/common';

@Component({
  selector: 'app-menu-component',
  imports: [LogoComponent, SearchMovieComponent, LinkNavegationComponent, ButtonRigthCustomComponent, NgClass],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
  protected iconSettings: string = iconSettings;
  protected iconUser: string = "https://img.icons8.com/?size=100&id=98957&format=png&color=67e7f9";

  protected dataButtonMenuRigth = [
    {
      title: "Deletar Conta",
      urlIcon: iconDelete
    },
     {
      title: "Sair",
      urlIcon: iconGoOut
    }
  ]
}
