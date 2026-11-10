import { Component, inject, signal } from '@angular/core';
import { LogoComponent } from '../logo.component/logo.component';
import { iconDelete, iconGoOut, iconSearch, iconSettings } from './constants/icons.menu';
import { iconClose, iconUser } from '../../../../environments/environments-icons';
import { SearchMovieComponent } from './components/search.movie.component/search.movie.component';
import { LinkNavegationComponent } from './components/link.navegation.component/link.navegation.component';
import { ButtonRigthCustomComponent } from './components/button.rigth.custom.component/button.rigth.custom.component';
import { NgClass } from '../../../../../node_modules/@angular/common';
import { ButtonOnlyOneIconeComponent } from '../button.only.one.icone.component/button.only.one.icone.component';

@Component({
  selector: 'app-menu-component',
  imports: [LogoComponent, SearchMovieComponent, LinkNavegationComponent, ButtonRigthCustomComponent, NgClass, ButtonOnlyOneIconeComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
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

  protected dataButtonOnlyIcon = [
    {
      srcImg: iconSettings,
      widthImg: "w-8"
    },
      {
      srcImg: iconClose,
      widthImg: "w-8"
    }
  ]

  protected isHiddenCardSettingsUser = signal<boolean>(true);

  protected alterDisplayCardSettingsUser(): void{
    this.isHiddenCardSettingsUser.set(!this.isHiddenCardSettingsUser())
  }
}
