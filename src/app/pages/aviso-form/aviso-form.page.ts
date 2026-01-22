import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ActivatedRoute, Router } from '@angular/router'; // Para obtener parámetros de ruta y navegar
import { DataService } from '../../services/data'; // Servicio de datos
import { Aviso } from '../../interfaces/aviso.interface'; // Interfaz del aviso
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera'; // Plugin de la cámara

@Component({
  selector: 'app-aviso-form',
  templateUrl: './aviso-form.page.html',
  styleUrls: ['./aviso-form.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule, // Para validaciones más avanzadas si las implementas
    IonicModule
  ]
})
export class AvisoFormPage implements OnInit {
  aviso: Aviso = {
    id: '',
    titulo: '',
    descripcion: '',
    fecha: new Date().toISOString(), // Fecha actual por defecto
    foto: ''
  };
  isEditing: boolean = false;
  // Puedes añadir un FormGroup para validación aquí

  constructor(
    private route: ActivatedRoute,
    private dataService: DataService,
    private router: Router
  ) { }

  async ngOnInit() {
    const avisoId = this.route.snapshot.paramMap.get('id');
    if (avisoId) {
      this.isEditing = true;
      const foundAviso = await this.dataService.getAvisoById(avisoId);
      if (foundAviso) {
        this.aviso = foundAviso;
      }
    }
  }

  async saveAviso() {
    // Aquí puedes añadir validaciones del formulario
    await this.dataService.saveAviso(this.aviso);
    this.router.navigate(['/publicaciones']);
  }

  async takePicture() {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Base64, // Devuelve la imagen como Base64
      source: CameraSource.Camera
    });

    if (image.base64String) {
      this.aviso.foto = `data:image/jpeg;base64,${image.base64String}`;
    }
  }

  goBack() {
    this.router.navigate(['/publicaciones']);
  }
}
