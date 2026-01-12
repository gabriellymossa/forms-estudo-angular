import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { SobreComponent } from './pages/sobre/sobre.component';
import { ServicosPrestadosComponent } from './pages/servicos-prestados/servicos-prestados.component';

export const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: '',
        title: 'Home',
        component: HomeComponent,
      },
      {
        path: 'sobre',
        title: 'Sobre',
        loadComponent: () => import('./pages/sobre/sobre.component').then((p) => p.SobreComponent),
      },
      {
        path: 'servicos/:id',
        title: 'Serviços',
        component: ServicosPrestadosComponent
      },
    ]
  },
  {//página coringa, qualquer acesso em uma página que não existe irá cair nessa página
    path: '**',
    title: 'Not Found',
    loadComponent: () => import('./pages/not-found/not-found.component')
  }

];
