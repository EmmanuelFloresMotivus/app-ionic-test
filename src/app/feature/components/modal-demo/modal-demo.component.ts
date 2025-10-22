import { Component, OnInit } from '@angular/core';
import { ModalController, IonContent, IonButton } from '@ionic/angular/standalone';
import { StandardModalComponent } from '../standard-modal/standard-modal.component';

@Component({
  selector: 'app-modal-demo',
  templateUrl: './modal-demo.component.html',
  styleUrls: ['./modal-demo.component.scss'],
  imports: [IonButton, IonContent],
})
export class ModalDemoComponent {

  constructor(private modalCtrl: ModalController) { }


  async openStandardModal() {
    const modal = await this.modalCtrl.create({
      component: StandardModalComponent,
      cssClass: 'standard-modal',
      componentProps: {
        title: 'Aviso',
        message: 'Este es un modal estándar centrado con Ionic + Angular 20.'
      }
    });

    await modal.present();
    const {data} = await modal.onDidDismiss();
    console.log('Modal cerrado con:',  data);
  }

}
