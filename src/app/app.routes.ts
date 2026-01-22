// src/app/app.routes.ts
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core'; // Se usa para el @NgModule de AppRoutingModule

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'publicaciones',
    pathMatch: 'full'
  },
  {
    path: 'publicaciones',
    loadComponent: () => import('./pages/publicaciones/publicaciones.page').then(m => m.PublicacionesPage)
  },
  {
    path: 'aviso-form',
    loadComponent: () => import('./pages/aviso-form/aviso-form.page').then(m => m.AvisoFormPage)
  },
  {
    path: 'aviso-form/:id',
    loadComponent: () => import('./pages/aviso-form/aviso-form.page').then(m => m.AvisoFormPage)
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { } // Este módulo es para el bootstrapping de las rutas
