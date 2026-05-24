import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { email, form, FormField, required } from '@angular/forms/signals';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DatePickerModule } from 'primeng/datepicker';
import { DividerModule } from 'primeng/divider';
import { InputMaskModule } from 'primeng/inputmask';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SelectModule } from 'primeng/select';

interface LoginData {
  email: string;
  password: string;
  notes: string[];
}

@Component({
  selector: 'app-login-form',
  imports: [FormField, ButtonModule, CheckboxModule, DatePickerModule, DividerModule, InputMaskModule, InputTextModule, RadioButtonModule, SelectModule, MessageModule],
  templateUrl: './login-form.html',
  styleUrl: './login-form.sass',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginForm {
  loginModel = signal<LoginData>({
    email: '',
    password: '',
    notes: ['note1', 'note2'],
  });
  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, {message: 'Email is required'});
    required(schemaPath.password, {message: 'Password is required'});
    email(schemaPath.email, {message: 'Invalid email format'});
  });

  submit() {
    console.log('Login data:', this.loginModel());
  }

  addNote() {
    this.loginModel.update(m => ({
      ...m,
      notes: [...m.notes, ''] // Appends a new empty string to the array
    }));
  }

  removeNote(index: number) {
    this.loginModel.update(m => ({
      ...m,
      notes: m.notes.filter((_, i) => i !== index) // Removes the note at the specified index
    }));
  }
}
