import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '../../../../../../../../../node_modules/@angular/common';
import { NAVEGATION_OPTIONS_MENU } from '../../../../../../../../core/menu/constants/menu-links-constants';

@Component({
  selector: 'app-button-top-custom-component',
  imports: [NgClass],
  templateUrl: './button.top.custom.component.html',
  styleUrl: './button.top.custom.component.css',
})
export class ButtonTopCustomComponent {
@Output() identifierSelectedButton = new EventEmitter<NAVEGATION_OPTIONS_MENU>();

 @Input() dataButton: {title: string, isSelected: boolean, id: NAVEGATION_OPTIONS_MENU} = {
    title: "",
    isSelected: false,
    id: NAVEGATION_OPTIONS_MENU.HOME
  }

  protected  emitIdButton(): void {
    this.identifierSelectedButton.emit(this.dataButton.id);
  }
;}
