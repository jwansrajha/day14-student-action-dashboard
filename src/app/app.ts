import { Component, computed, effect, signal } from '@angular/core';
import { ActionButton } from './action-button/action-button';
import { StudentCard } from './student-card/student-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ActionButton, StudentCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Signals Basics: reactive counter in the Parent Component.
  count = signal(0);
  doubleCount = computed(() => this.count() * 2);

  constructor() {
    effect(() => {
      console.log('Counter changed:', this.count());
    });
  }

  increaseCount() {
    this.count.update(value => value + 1);
  }

  resetCount() {
    this.count.set(0);
  }

  studentName = 'Sample Student';
  message = 'Choose an action to get started.';
  messageTitle = 'Ready for action';

  onAction(action: string) {
    this.messageTitle = `${action} clicked`;
    this.message = `The ${action} button sent an event to the parent.`;
  }

  onStudentSelected(name: string) {
    this.messageTitle = 'Student selected';
    this.message = `${name} was selected using output().`;
  }
}
