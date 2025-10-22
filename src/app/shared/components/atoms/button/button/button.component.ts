import { Component, input, OnInit } from '@angular/core';
import { IonButton, IonButtons, IonIcon } from "@ionic/angular/standalone";

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  imports: [IonIcon, IonButtons,  IonButton],
})
export class ButtonComponent  implements OnInit {


  title = input<string | null>(null);
  expand = input<'block' | 'full' | string >(undefined);
  fill = input<'clear' | 'outline' | 'solid' | string>('solid');
  size = input<'small' | 'default' | 'large' >('default');
  disabled = input<boolean>(false);
  color = input<'primary' | string>('');
  shape = input<'round' | string>(undefined);

  constructor() { }

  ngOnInit() {}

}
