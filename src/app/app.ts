import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginForm } from './login-form/login-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoginForm],
  templateUrl: './app.html',
  styleUrl: './app.sass'
})
export class App {}
