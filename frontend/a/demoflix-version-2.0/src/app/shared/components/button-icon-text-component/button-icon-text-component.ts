import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button-icon-text-component',
  imports: [],
  templateUrl: './button-icon-text-component.html',
  styleUrl: './button-icon-text-component.css',
})
export class ButtonIconTextComponent {
  @Input() dataButton:{title: string, backgroundColor: string, fontSizeText: string, colorText: string, widthImg: string, heigthImg: string, linkImg: string, colorBorder: string} = {
    title: "default",
    backgroundColor: "#67E8F9",
    fontSizeText: '16px',
    colorText: '#000000',
    widthImg: "20px",
    heigthImg: "20px",
    linkImg: "https://img.icons8.com/?size=100&id=fjx0LfGCNuZb&format=png&color=1A1A1A",
    colorBorder: ""
  }

}
