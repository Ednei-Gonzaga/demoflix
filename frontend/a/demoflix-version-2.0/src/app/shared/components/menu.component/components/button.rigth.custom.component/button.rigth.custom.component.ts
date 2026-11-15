import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button-rigth-custom-component',
  imports: [],
  templateUrl: './button.rigth.custom.component.html',
  styleUrl: './button.rigth.custom.component.css',
})
export class ButtonRigthCustomComponent {
  @Input() dataButton: {title: string, urlIcon: string, id: string} = {
    title: "",
    urlIcon: "",
    id: ""
  }
  
  @Output() clickButton = new EventEmitter<string>();

  protected emitClickButton(): void {
    this.clickButton.emit(this.dataButton.id);
  }
}
