import { Component, input } from '@angular/core';

@Component({
  selector: 'app-simple-loading-component',
  imports: [],
  templateUrl: './simple-loading-component.html',
  styleUrl: './simple-loading-component.css',
})
export class SimpleLoadingComponent {

  titleLoading = input.required<string>();

}
