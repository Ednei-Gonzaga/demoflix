import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass } from '../../../../../node_modules/@angular/common';

@Component({
  selector: 'app-button-only-one-icone-component',
  imports: [NgClass],
  templateUrl: './button.only.one.icone.component.html',
  styleUrl: './button.only.one.icone.component.css',
})
export class ButtonOnlyOneIconeComponent {

  @Input() dataButton: {srcImg: string, widthImg: string} = {
    srcImg: "",
    widthImg: "w-8"
  }

  @Output() clickButton = new EventEmitter<void>();

  protected emitClickEvent(): void {
    this.clickButton.emit();
  }

}
