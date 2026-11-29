import { Component, EventEmitter, inject, Output, signal } from '@angular/core';
import { LogoComponent } from '../logo.component/logo.component';
import { iconDelete, iconGoOut, iconSearch, iconSettings } from './constants/icons.menu';
import { iconClose, iconUser } from '../../../../environments/environments-icons';
import { SearchMovieComponent } from './components/search.movie.component/search.movie.component';
import { LinkNavegationComponent } from './components/link.navegation.component/link.navegation.component';
import { ButtonRigthCustomComponent } from './components/button.rigth.custom.component/button.rigth.custom.component';
import { NgClass, UpperCasePipe } from '../../../../../node_modules/@angular/common';
import { ButtonOnlyOneIconeComponent } from '../button.only.one.icone.component/button.only.one.icone.component';
import { DeleteAccountDialogComponent } from './components/delete.account.dialog.component/delete.account.dialog.component';
import { MenuApiRequestService } from './services/menu.api.request.service';
import { UserProfileResponse } from '../../../../core/user/model/user.api.model';
import { NAVEGATION_OPTIONS_MENU } from '../../../../core/menu/constants/menu-links-constants';

@Component({
  selector: 'app-menu-component',
  imports: [LogoComponent, SearchMovieComponent, LinkNavegationComponent, ButtonRigthCustomComponent, NgClass, ButtonOnlyOneIconeComponent, DeleteAccountDialogComponent, UpperCasePipe],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent {
  @Output() linkMenuSelected = new EventEmitter<NAVEGATION_OPTIONS_MENU>();

  private menuApiRequestService = inject(MenuApiRequestService)

  protected isHiddenCardDeleteAccount = signal<boolean>(true)

  protected iconUser: string = "https://img.icons8.com/?size=100&id=98957&format=png&color=67e7f9";

  protected dataUserProfileMenuSettings = this.menuApiRequestService.findProfileUser(); 

  protected dataButtonMenuRigth = [
    {
      title: "Deletar Conta",
      urlIcon: iconDelete,
      id: "delete"
    },
     {
      title: "Sair",
      urlIcon: iconGoOut,
      id: "out"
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

  
  //Metodos
  protected alterDisplayCardSettingsUser(): void{
    this.isHiddenCardSettingsUser.set(!this.isHiddenCardSettingsUser())
  }

  protected alterDisplayCardDeleteAccount(): void {
    this.isHiddenCardDeleteAccount.set(!this.isHiddenCardDeleteAccount())
  }

  protected outAccountLogged(): void {
    localStorage.removeItem('token');
    // DIRECIONAR PARA LOGIN  
  }
  
}
