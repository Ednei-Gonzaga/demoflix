import { TitleCasePipe, NgClass } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button-only-text-component',
  imports: [TitleCasePipe, NgClass],
  templateUrl: './button.only.text.component.html',
  styleUrl: './button.only.text.component.css',
})
export class ButtonOnlyTextComponent {
  @Input() dataButton: {text: string, backgroundColor: string,textColor: string, type: string} = {
    text: "default",
    backgroundColor: "bg-black",
    textColor: "text-white",
    type: "button"
  }

  @Input() isButtonDisable: boolean = false;

  @Output() emitClick = new EventEmitter<void>();


}
