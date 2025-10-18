import { Component, input, model, signal  } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {  IonInput,
  IonItem,
  IonLabel,
  IonButton, IonHeader, IonContent, IonToolbar, IonTitle } from "@ionic/angular/standalone";

@Component({
  selector: 'app-input-password',
  templateUrl: './input-password.component.html',
  styleUrls: ['./input-password.component.scss'],
  imports: [IonTitle, IonToolbar, IonContent, IonHeader,
    FormsModule,
    IonInput,
    IonItem,
    IonLabel,
    IonButton
  ]
})
export class InputPasswordComponent {


  label = input<string>('Contraseña');
  placeholder = input<string>('');
  showButtonText = input<string>('Mostrar');
  hideButtonText = input<string>('Ocultar');

  value = model<string>('');

  isPasswordVisible = signal(false);

  get inputType(): 'password' | 'text' {
    return this.isPasswordVisible() ? 'text' : 'password';
  }

  get buttonText(): string {
    return this.isPasswordVisible() ? this.hideButtonText() : this.showButtonText();
  }

  onInputChange(event: any) {
    const newValue = event.detail.value || '';
    this.value.set(newValue);
  }

  toggleVisibility() {
    this.isPasswordVisible.update(current => !current);
  }


}
