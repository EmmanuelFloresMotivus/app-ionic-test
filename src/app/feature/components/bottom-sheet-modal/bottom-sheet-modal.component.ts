import { Component, computed, input, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  ModalController, IonButton, IonGrid, IonRow, IonCol } from "@ionic/angular/standalone";

@Component({
  selector: 'app-bottom-sheet-modal',
  templateUrl: './bottom-sheet-modal.component.html',
  styleUrls: ['./bottom-sheet-modal.component.scss'],
  imports: [IonCol, IonRow, IonGrid, IonButton, FormsModule,IonHeader,IonContent],
})
export class  BottomSheetModalComponent {

  titleS!: WritableSignal<string>;
  messageS!: WritableSignal<string>;

  // Fallbacks por si no llegan (evita errores en plantillas)
  private readonly _fallbackTitle = signal('');
  private readonly _fallbackMsg   = signal('');

  // Lecturas seguras: usa la signal real si existe, si no el fallback
  get title()   { return this.titleS ?? this._fallbackTitle; }
  get message() { return this.messageS ?? this._fallbackMsg; }
  initial!: { title: string; message: string };

  readonly trimmedMessage = computed(() => this.message().toUpperCase());

  constructor(private modalCtrl: ModalController) {}

  resetToInitial() {
    this.titleS.set(this.initial.title);
    this.messageS.set(this.initial.message);
  }


   closeConfirmed() {
    this.resetToInitial();
    this.modalCtrl.dismiss({ confirmed: true });
  }

  close() {
    this.modalCtrl.dismiss({ action: 'cancelled'});
  }


}
