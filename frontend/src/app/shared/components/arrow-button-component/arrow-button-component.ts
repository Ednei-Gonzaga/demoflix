import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-arrow-button-component',
  imports: [],
  templateUrl: './arrow-button-component.html',
  styleUrl: './arrow-button-component.css',
})
export class ArrowButtonComponent {
@Input() arrowDirection: 'left' | 'right' = 'left';

@Input() radiusButtun: string = '100%';

@Output() emitDirectionButton = new EventEmitter< 'left' | 'right'>();

protected emitDiretion(): void {
   this.emitDirectionButton.emit(this.arrowDirection);
}

}
