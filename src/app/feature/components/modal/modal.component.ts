import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { BottomSheetModalComponent } from '../bottom-sheet-modal/bottom-sheet-modal.component';

import { IonTitle, ModalController, IonHeader, IonContent, IonToolbar, IonButton} from "@ionic/angular/standalone";

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  imports: [IonHeader, IonTitle, IonContent, IonToolbar, IonButton],
})
export class ModalComponent implements OnInit {

  //readonly titleS: WritableSignal<string>   = signal('Confirma que tus iniciales sean correctas.');
  //readonly messageS: WritableSignal<string> = signal('Texto inicial desde el controller.');

  titleS = signal('Confirma que tus iniciales sean correctas.');
  messageS = signal('Texto inicial desde el controller.');


  constructor(private modalCtrl: ModalController) {}

  ngOnInit(): void {
    setTimeout(() => this.titleS.set('Actualizado'), 4000);
    setTimeout(() => this.messageS.set('El mensaje también ha sido actualizado dinámicamente!'), 4000);
  }


  async openModal() {

    const modal = await this.modalCtrl.create({
      component: BottomSheetModalComponent,
      //backdropDismiss : false,
      //mode: 'ios',
      cssClass: 'bottom-sheet',
      initialBreakpoint: 0.5,
      breakpoints: [0.5],
      componentProps: {
        titleS: this.titleS,
        messageS: this.messageS,
        initial: {
          title: this.titleS(),
          message: this.messageS()
        }
      },
    });
    modal.present();

    const { data } = await modal.onWillDismiss();
    if (data?.confirmed) {
      // manejar confirmación si lo necesitas
    }
  }

  // ejemplos de actualización dinámica:
  setNetKey() {
    this.titleS.set('Inicia Session de forma segura');
    this.messageS.set('Desde Netkey');
  }

  appendNote() {
    this.messageS.update(v => v + '\n\n\nNota: se agrega otra linea al mensaje.');
  }

}
