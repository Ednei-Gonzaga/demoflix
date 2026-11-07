import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button-footer-custom-component',
  imports: [],
  templateUrl: './button.footer.custom.component.html',
  styleUrl: './button.footer.custom.component.css',
})
export class ButtonFooterCustomComponent {
  @Input() dataButton: {linkImage: string, title: string} = 
      {
        linkImage: "",
        title: ""
      }

}
