import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '../../../../../../../../../node_modules/@angular/common';
import { NAVEGATION_OPTIONS_MENU } from '../../../../../../../../core/menu/constants/menu-links-constants';

@Component({
  selector: 'app-button-footer-custom-component',
  imports: [NgClass],
  templateUrl: './button.footer.custom.component.html',
  styleUrl: './button.footer.custom.component.css',
})
export class ButtonFooterCustomComponent {
  @Output() identifierSelectedButton = new EventEmitter<NAVEGATION_OPTIONS_MENU>();
  

  @Input() dataButton: {title: string, linkImage: string, colorImage: "4D4D4D" | "67e7f9", isSelected: boolean, id: NAVEGATION_OPTIONS_MENU} = 
      {
        linkImage: "",
        title: "",
        colorImage:  "4D4D4D",
        isSelected: false,
        id: NAVEGATION_OPTIONS_MENU.HOME
    }

  protected  emitIdButton(): void {
    this.identifierSelectedButton.emit(this.dataButton.id);
  }

}
