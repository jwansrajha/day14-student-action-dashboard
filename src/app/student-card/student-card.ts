import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-student-card',
  standalone: true,
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard {
  name = input.required<string>();
  major = input('Computer Science Student');
  selected = output<string>();

  selectStudent() {
    this.selected.emit(this.name());
  }
}
