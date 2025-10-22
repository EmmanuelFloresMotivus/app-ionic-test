import { Component, input, OnInit } from '@angular/core';
import { IonButton, IonSpinner } from "@ionic/angular/standalone";

@Component({
  selector: 'app-buttons',
  templateUrl: './buttons.component.html',
  styleUrls: ['./buttons.component.scss'],
  imports: [IonButton, IonSpinner],
})
export class ButtonsComponent {

  label   = input<string>('Botón');
  color   = input<string>('primary');
  fill    = input<'solid'|'outline'|'clear'>('solid');
  loading = input<boolean>(false);
  onClick = input<() => void>(() => {});

}
