import { Component, computed, OnInit, signal } from '@angular/core';
import { ModalController, IonButton, IonContent, IonTitle, IonToolbar, IonHeader } from '@ionic/angular/standalone';

@Component({
  selector: 'app-standard-modal',
  templateUrl: './standard-modal.component.html',
  styleUrls: ['./standard-modal.component.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class StandardModalComponent  implements OnInit {

  title?: string;
  message?: string;

  readonly titleS = signal<string>('');
  readonly messageS = signal<string>('');
  readonly messageTrim = computed(() => this.messageS().trim());

  constructor(private modalCtrl: ModalController) {}

  ngOnInit():void{
    if(this.title !== undefined) this.titleS.set(this.title);
    if(this.message !== undefined) this.messageS.set(this.message);
  }

  close(role: 'cancel' | 'ok' = 'cancel'): void {
    this.modalCtrl.dismiss();
  }

}
