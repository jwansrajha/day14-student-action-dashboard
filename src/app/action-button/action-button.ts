import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-action-button',
  standalone: true,
  templateUrl: './action-button.html',
  styleUrl: './action-button.css'
})
export class ActionButton {
  @Input() label = '';
  @Input() color = 'purple';
  @Output() pressed = new EventEmitter<string>();

  handleClick() {
    this.pressed.emit(this.label);
  }
}
