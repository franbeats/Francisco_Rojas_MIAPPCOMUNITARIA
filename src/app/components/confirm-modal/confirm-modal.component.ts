import { Component, Input } from '@angular/core';
import { ModalController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-modal',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>Confirmar Acción</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="cancel()">Cerrar</ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content class="ion-padding">
      <p>{{ message }}</p>
      <ion-button expand="block" color="danger" (click)="confirm()">Confirmar</ion-button>
      <ion-button expand="block" fill="outline" (click)="cancel()">Cancelar</ion-button>
    </ion-content>
  `,
  standalone: true,
  imports: [
    CommonModule,
    IonicModule
  ]
})
export class ConfirmModalComponent {
  @Input() message: string = '¿Estás seguro?';
  constructor(private modalController: ModalController) { }
  confirm() { this.modalController.dismiss(null, 'confirm'); }
  cancel() { this.modalController.dismiss(null, 'cancel'); }
}

