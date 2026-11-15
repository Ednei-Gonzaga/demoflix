import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '../../../../../../../../../node_modules/@angular/common';

@Component({
  selector: 'app-button-top-custom-component',
  imports: [NgClass],
  templateUrl: './button.top.custom.component.html',
  styleUrl: './button.top.custom.component.css',
})
export class ButtonTopCustomComponent {
@Output() identifierSelectedButton = new EventEmitter<string>;

 @Input() dataButton: {title: string, isSelected: boolean, id: string} = {
    title: "",
    isSelected: false,
    id: ""
  }

  protected  emitIdButton(): void {
    this.identifierSelectedButton.emit(this.dataButton.id);
  }
;}
