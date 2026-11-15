import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-text-icon-component',
  imports: [],
  templateUrl: './text.icon.component.html',
  styleUrl: './text.icon.component.css',
})
export class TextIconComponent {

  @Input() dataComponent: {title: string, iconImg: string} ={
    title: "",
    iconImg: ""
  }

}
