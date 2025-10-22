import { Component, computed, OnInit, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCol, IonGrid, IonRow } from "@ionic/angular/standalone";
import { ButtonComponent } from "../button/button.component";

export type IonicColor =
  | 'primary' | 'secondary' | 'tertiary'
  | 'success' | 'warning' | 'danger'
  | 'light' | 'medium' | 'dark';

export type IonicFill = 'solid' | 'outline' | 'clear';

export interface AppButton {
  id: string;
  title: string;
  expand: string;
  shape: string;           // único para manejar loading por botón
  color?: IonicColor;
  fill?: IonicFill;
  size?: 'small' | 'default' | 'large';
}


@Component({
  selector: 'app-button-demo',
  templateUrl: './button-demo.component.html',
  styleUrls: ['./button-demo.component.scss'],
  imports: [IonRow, IonGrid, IonCol, IonContent, IonTitle, IonToolbar, IonHeader, ButtonComponent],
})
export class ButtonDemoComponent  implements OnInit {



  constructor() { }

  ngOnInit() {}

  buttons = signal<AppButton[]>([
    { id: 'continue',  title: 'Continuar', expand:'full' ,shape:'round',color: 'primary', fill: 'solid', size: 'large'},
    { id: 'cancelar', title: 'Cancelar',expand: 'block',shape: 'round', color: 'warning',   fill: 'solid', size: 'large' },
    { id: 'prueba', title: 'Prueba',expand: 'block',shape: 'round', color: 'success',   fill: 'solid', size: 'large' },
    { id: 'prueba1', title: 'Prueba1',expand: 'full',shape: 'round', color: 'success',   fill: 'solid', size: 'large' },
  ]);

   // Agrupador: pares de 'block'; 'full' va solo en su fila
  rows = computed(() => {
    const src = this.buttons();
    const out: AppButton[][] = [];
    let bucket: AppButton[] = [];

    for (const b of src) {
      if (b.expand === 'full') {
        // vacía par pendiente si la hubiera
        if (bucket.length) { out.push(bucket); bucket = []; }
        out.push([b]); // 'full' ocupa su propia fila
      } else {
        bucket.push(b);         // block
        if (bucket.length === 2) {
          out.push(bucket);     // par completado
          bucket = [];
        }
      }
    }
    if (bucket.length) out.push(bucket); // último block suelto
    return out;
  });

}
