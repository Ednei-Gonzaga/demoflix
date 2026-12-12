import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ArrowButtonComponent } from '../arrow-button-component/arrow-button-component';

@Component({
  selector: 'app-card-pagination-component',
  imports: [ArrowButtonComponent],
  templateUrl: './card-pagination-component.html',
  styleUrl: './card-pagination-component.css',
})
export class CardPaginationComponent {
  @Output() directionButton = new EventEmitter<'left' | 'right'>();
  
  @Input() paginationCurrent: number = 1;

  @Input() paginationTotal: number = 0;


}
