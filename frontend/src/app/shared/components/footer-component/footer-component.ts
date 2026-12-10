import { DatePipe, TitleCasePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-footer-component',
  imports: [TitleCasePipe, DatePipe],
  templateUrl: './footer-component.html',
  styleUrl: './footer-component.css',
})
export class FooterComponent {

  protected textLinks: string [] = [
    'Politica de Privacidade',
    'Termos de Serviço',
    'central de Ajuda'
  ]

  protected dataCurrent = Date.now()
 
}
