import { Component, signal } from '@angular/core';
import { IonContent, IonTitle, IonToolbar, IonHeader } from "@ionic/angular/standalone";
import { ButtonsComponent } from "../buttons/buttons.component";


export type IonicColor =
  | 'primary' | 'secondary' | 'tertiary'
  | 'success' | 'warning' | 'danger'
  | 'light' | 'medium' | 'dark';

export type IonicFill = 'solid' | 'outline' | 'clear';

export interface AppButton {
  id: string;                 // único para manejar loading por botón
  label: string;
  color?: IonicColor;
  fill?: IonicFill;
  onClick?: () => void;       // callback ya preparado
}

@Component({
  selector: 'app-buttons-demo',
  templateUrl: './buttons-demo.component.html',
  styleUrls: ['./buttons-demo.component.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, ButtonsComponent],
})
export class ButtonsDemoComponent  {

  private loadingMap = signal<Record<string, boolean>>({});

  setLoading(id: string, v: boolean) {
    this.loadingMap.update(m => ({ ...m, [id]: v }));
  }


  private onBack    = () => { this.setLoading('back', true);    setTimeout(() => this.setLoading('back', false), 3000); };
  private onConfirm = () => { this.setLoading('confirm', true); setTimeout(() => this.setLoading('confirm', false), 3000); };

  noop = () => {};

  isLoading = (id: string) => !!this.loadingMap()[id];

  buttons = signal<AppButton[]>([
    { id: 'back',    label: 'Regresar',  color: 'danger', fill: 'outline', onClick: this.onBack },
    //{ id: 'confirm', label: 'Confirmar', color: 'dark',   fill: 'solid',   onClick: this.onConfirm },
  ]);
}
