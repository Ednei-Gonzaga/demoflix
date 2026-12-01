import { Component } from '@angular/core';
import { ButtonIconTextComponent } from '../../../../../../../shared/components/button-icon-text-component/button-icon-text-component';

@Component({
  selector: 'app-card-hero-component',
  imports: [ButtonIconTextComponent],
  templateUrl: './card-hero-component.html',
  styleUrl: './card-hero-component.css',
})
export class CardHeroComponent {

  protected dataButton = [
    {
      title: "Assitir Trailer",
      backgroundColor: "#67E8F9",
      fontSizeText: '16px',
      colorText: '#000000',
      widthImg: "20px",
      heigthImg: "20px",
      linkImg: "https://img.icons8.com/?size=100&id=fjx0LfGCNuZb&format=png&color=1A1A1A",
      colorBorder: ""
    },
    {
    title: "Mais Informações",
    backgroundColor: "#1d1d1d",
    fontSizeText: '16px',
    colorText: '#FFFFFF',
    widthImg: "25px",
    heigthImg: "25px",
    linkImg: "https://img.icons8.com/?size=100&id=77&format=png&color=FFFFFF",
    colorBorder: "#8989899c"
    }
  ]

}
