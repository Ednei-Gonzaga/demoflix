import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button-rigth-custom-component',
  imports: [],
  templateUrl: './button.rigth.custom.component.html',
  styleUrl: './button.rigth.custom.component.css',
})
export class ButtonRigthCustomComponent {

  @Input() dataButton: {title: string, urlIcon: string} = {
    title: "",
    urlIcon: ""
  }

}
