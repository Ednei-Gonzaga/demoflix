import { Component, EventEmitter, Output, signal } from '@angular/core';
import { ButtonFooterCustomComponent } from './components/button.footer.custom.component/button.footer.custom.component';
import { ButtonTopCustomComponent } from './components/button.top.custom.component/button.top.custom.component';
import { NAVEGATION_OPTIONS_MENU } from '../../../../../../core/menu/constants/menu-links-constants';

@Component({
  selector: 'app-link-navegation-component',
  imports: [ButtonFooterCustomComponent, ButtonTopCustomComponent],
  templateUrl: './link.navegation.component.html',
  styleUrl: './link.navegation.component.css',
})
export class LinkNavegationComponent {
  @Output() identifierSelectedButton = new EventEmitter<NAVEGATION_OPTIONS_MENU>();
  private colorIconFooterButton: "4D4D4D" = "4D4D4D";

  protected dataFooterButton = signal<{title: string, linkImage: string, colorImage: '4D4D4D' | '67e7f9', isSelected: boolean, id: NAVEGATION_OPTIONS_MENU }[]>([
  {
      colorImage: "67e7f9",
      linkImage: "https://img.icons8.com/?size=100&id=4hcdNUVl3uuv&format=png&color=",
      title: "Início",
      isSelected: true,
      id: NAVEGATION_OPTIONS_MENU.HOME
    },
    {
        colorImage: "4D4D4D",
      linkImage: "https://img.icons8.com/?size=100&id=EYpsuynPA2Ra&format=png&color=",
      title: "Filmes",
      isSelected: false,
      id: NAVEGATION_OPTIONS_MENU.MOVIE
    },
    {
        colorImage: "4D4D4D",
      linkImage: "https://img.icons8.com/?size=100&id=111173&format=png&color=",
      title: "Séries",
      isSelected: false,
      id: NAVEGATION_OPTIONS_MENU.TV
    },
    {
        colorImage: "4D4D4D",
      linkImage: "https://img.icons8.com/?size=100&id=AvkWmDeigMOB&format=png&color=",
      title: "Favoritos",
      isSelected: false,
      id: NAVEGATION_OPTIONS_MENU.FAVORITE
    }
  ])

  protected dataTopButton = signal<{title: string, isSelected: boolean, id: NAVEGATION_OPTIONS_MENU}[]> ([
    {
      title: "Início",
      isSelected: true,
      id: NAVEGATION_OPTIONS_MENU.HOME
    },
    { 
      title: "Filmes",
      isSelected: false,
      id: NAVEGATION_OPTIONS_MENU.MOVIE
    },
    {
      title: "Séries",
      isSelected: false,
      id: NAVEGATION_OPTIONS_MENU.TV
    },
    {
      title: "Favoritos",
      isSelected: false,
      id: NAVEGATION_OPTIONS_MENU.FAVORITE
    }
  ])

  protected alterButtonSelectedEndEmitValue(valueButton: NAVEGATION_OPTIONS_MENU): void {
        this.dataTopButton.update(data => data.map(dataButton => 
           valueButton === dataButton.id ? 
              {...dataButton, isSelected: true} : {...dataButton, isSelected: false}
        ));

        this.dataFooterButton.update(data => data.map(dataButton => 
          dataButton.id === valueButton ? {...dataButton, isSelected: true, colorImage: "67e7f9"} : 
            {...dataButton, isSelected: false, colorImage: "4D4D4D"}
        ))

        this.identifierSelectedButton.emit(valueButton);
  }

}

  