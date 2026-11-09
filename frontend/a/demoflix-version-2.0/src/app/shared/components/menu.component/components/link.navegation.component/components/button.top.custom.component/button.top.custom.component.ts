import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button-top-custom-component',
  imports: [],
  templateUrl: './button.top.custom.component.html',
  styleUrl: './button.top.custom.component.css',
})
export class ButtonTopCustomComponent {
 @Input() title: string = ""
;}
