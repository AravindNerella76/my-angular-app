import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { iUser, user } from '../user';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent extends user implements OnInit , iUser {
  title = 'my-new-app';
  name='avind'
  ngOnInit(): void {
      console.log('hello');
      
  }
  // name='aravind'
}
