import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Aviso } from '../../interfaces/aviso.interface';

@Component({
  selector: 'app-aviso-card',
  templateUrl: './aviso-card.component.html',
  styleUrls: ['./aviso-card.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule
  ]
})
export class AvisoCardComponent {
  @Input() aviso: Aviso = { id: '', titulo: '', descripcion: '', fecha: '' };
  @Output() delete = new EventEmitter<string>();

  constructor() { }

  onDeleteClick() {
    this.delete.emit(this.aviso.id);
  }
}

