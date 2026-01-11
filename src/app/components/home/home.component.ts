import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  features = [
    { icon: 'plus-circle', text: 'Add and manage your todos' },
    { icon: 'check-circle', text: 'Mark tasks as complete' },
    { icon: 'delete', text: 'Delete completed tasks' },
    { icon: 'save', text: 'Data persists in localStorage' }
  ];
}
