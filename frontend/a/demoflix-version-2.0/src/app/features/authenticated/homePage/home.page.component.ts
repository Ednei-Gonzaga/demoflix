import { Component } from '@angular/core';
import { MenuComponent } from '../../../shared/components/menu.component/menu.component';
import { UpperCasePipe,CurrencyPipe, DatePipe , TitleCasePipe, DecimalPipe, SlicePipe} from '@angular/common';

@Component({
  selector: 'app-home-page-component',
  imports: [MenuComponent, UpperCasePipe, CurrencyPipe, DatePipe, TitleCasePipe, DecimalPipe, SlicePipe],
  templateUrl: './home.page.component.html',
  styleUrl: './home.page.component.css',
})
export class HomePageComponent {

  filme = {
    titulo: 'o senhor dos aneis: a sociedade do anel',
    diretor: 'peter jackson',
    dataLancamento: new Date(2001, 11, 19),
    avaliacao: 8.87654,
    popularidade: 0.9235,
    orcamento: 93000000,
    faturamento: 871000000,
    duracao: 178,
    generos: ['Aventura', 'Fantasia', 'Drama'],
    sinopse: 'Um jovem hobbit recebe a missão de destruir um poderoso anel antes que ele caia nas mãos do senhor das trevas.',
    ativo: true
  };

}
