import { Component, EventEmitter, Output, signal } from '@angular/core';
import { ButtonFooterCustomComponent } from './components/button.footer.custom.component/button.footer.custom.component';
import { ButtonTopCustomComponent } from './components/button.top.custom.component/button.top.custom.component';

@Component({
  selector: 'app-link-navegation-component',
  imports: [ButtonFooterCustomComponent, ButtonTopCustomComponent],
  templateUrl: './link.navegation.component.html',
  styleUrl: './link.navegation.component.css',
})
export class LinkNavegationComponent {
  @Output() identifierSelectedButton = new EventEmitter<string>
  private colorIconFooterButton: "4D4D4D" = "4D4D4D";

  protected dataFooterButton = signal<{title: string, linkImage: string, colorImage: '4D4D4D' | '67e7f9', isSelected: boolean, id: string}[]>([
  {
      colorImage: "67e7f9",
      linkImage: "https://img.icons8.com/?size=100&id=4hcdNUVl3uuv&format=png&color=",
      title: "Início",
      isSelected: true,
      id: "home"
    },
    {
        colorImage: "4D4D4D",
      linkImage: "https://img.icons8.com/?size=100&id=EYpsuynPA2Ra&format=png&color=",
      title: "Filmes",
      isSelected: false,
      id: "movies"
    },
    {
        colorImage: "4D4D4D",
      linkImage: "https://img.icons8.com/?size=100&id=111173&format=png&color=",
      title: "Séries",
      isSelected: false,
      id: "tv"
    },
    {
        colorImage: "4D4D4D",
      linkImage: "https://img.icons8.com/?size=100&id=AvkWmDeigMOB&format=png&color=",
      title: "Favoritos",
      isSelected: false,
      id: "favorite"
    }
  ])

  protected dataTopButton = signal<{title: string, isSelected: boolean, id: string}[]> ([
    {
      title: "Início",
      isSelected: true,
      id: 'home'
    },
    { 
      title: "Filmes",
      isSelected: false,
      id: 'movies'
    },
    {
      title: "Séries",
      isSelected: false,
      id: 'tv'
    },
    {
      title: "Favoritos",
      isSelected: false,
      id: 'favorite'
    }
  ])

  protected alterButtonSelectedEndEmitValue(valueButton: string): void {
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

  