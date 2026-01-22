import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Aviso } from '../interfaces/aviso.interface';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private readonly AVISOS_KEY = 'mis_avisos';

  constructor() { }

  async getAvisos(): Promise<Aviso[]> {
    const { value } = await Preferences.get({ key: this.AVISOS_KEY });
    return value ? JSON.parse(value) : [];
  }

  async saveAviso(aviso: Aviso): Promise<void> {
    const avisos = await this.getAvisos();
    if (aviso.id) {
      const index = avisos.findIndex(a => a.id === aviso.id);
      if (index !== -1) {
        avisos[index] = aviso;
      }
    } else {
      aviso.id = Date.now().toString();
      avisos.push(aviso);
    }
    await Preferences.set({
      key: this.AVISOS_KEY,
      value: JSON.stringify(avisos)
    });
  }

  async deleteAviso(id: string): Promise<void> {
    let avisos = await this.getAvisos();
    avisos = avisos.filter(a => a.id !== id);
    await Preferences.set({
      key: this.AVISOS_KEY,
      value: JSON.stringify(avisos)
    });
  }

  async getAvisoById(id: string): Promise<Aviso | undefined> {
    const avisos = await this.getAvisos();
    return avisos.find(a => a.id === id);
  }
}

