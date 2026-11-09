import { Component } from '@angular/core';
import { ButtonFooterCustomComponent } from './components/button.footer.custom.component/button.footer.custom.component';
import { ButtonTopCustomComponent } from './components/button.top.custom.component/button.top.custom.component';

@Component({
  selector: 'app-link-navegation-component',
  imports: [ButtonFooterCustomComponent, ButtonTopCustomComponent],
  templateUrl: './link.navegation.component.html',
  styleUrl: './link.navegation.component.css',
})
export class LinkNavegationComponent {

  protected dataFooterButton = [
    {
      linkImage: "https://img.icons8.com/?size=100&id=4hcdNUVl3uuv&format=png&color=4D4D4D",
      title: "Início"
    },
      {
      linkImage: "https://img.icons8.com/?size=100&id=EYpsuynPA2Ra&format=png&color=4D4D4D",
      title: "Filmes",
    },
      {
      linkImage: "https://img.icons8.com/?size=100&id=111173&format=png&color=4D4D4D",
      title: "Séries",
    },
      {
      linkImage: "https://img.icons8.com/?size=100&id=AvkWmDeigMOB&format=png&color=4D4D4D",
      title: "Favoritos",
    }
  ]

  protected dataTopButton = ["Início", "Filmes", "Séries", "Favoritos"]

}
