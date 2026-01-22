import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { DataService } from '../../services/data';
import { Aviso } from '../../interfaces/aviso.interface';
import { ModalController, IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

// Importar los componentes standalone que se usan en el template de esta página
import { AvisoCardComponent } from '../../components/aviso-card/aviso-card.component';
import { ConfirmModalComponent } from '../../components/confirm-modal/confirm-modal.component'; // Necesario para ModalController.create()

@Component({
  selector: 'app-publicaciones',
  templateUrl: './publicaciones.page.html',
  styleUrls: ['./publicaciones.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    RouterModule, // Para routerLink o RouterOutlet si se usan en el template
    AvisoCardComponent // Importa el componente hijo standalone
  ]
})
export class PublicacionesPage implements OnInit {
  avisos: Aviso[] = [];

  constructor(
    private dataService: DataService,
    private router: Router,
    private modalController: ModalController
  ) { }

  ngOnInit() {
    this.loadAvisos();
  }

  ionViewWillEnter() { // Hook de ciclo de vida de Ionic
    this.loadAvisos();
  }

  async loadAvisos() {
    this.avisos = await this.dataService.getAvisos();
  }

  goToCreateAviso() {
    this.router.navigate(['/aviso-form']);
  }

  async openConfirmDeleteModal(avisoId: string) {
    const modal = await this.modalController.create({
      component: ConfirmModalComponent, // Aquí se instancia el ConfirmModalComponent
      componentProps: {
        message: '¿Estás seguro de que quieres eliminar este aviso?'
      }
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss();

    if (role === 'confirm') {
      await this.dataService.deleteAviso(avisoId);
      this.loadAvisos(); // Recargar la lista después de eliminar
    }
  }
}
