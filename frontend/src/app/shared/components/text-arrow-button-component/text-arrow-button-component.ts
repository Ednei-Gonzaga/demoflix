import { Component, EventEmitter, input, Output } from '@angular/core';

@Component({
  selector: 'app-text-arrow-button-component',
  imports: [],
  templateUrl: './text-arrow-button-component.html',
  styleUrl: './text-arrow-button-component.css',
})
export class TextArrowButtonComponent {
  dataButton = input.required<{
    title: string,
    type: 'left' | 'right'
  }>()

  @Output() clickEmit = new EventEmitter<void>();

}
