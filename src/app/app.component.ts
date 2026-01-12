import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

//Service
import { ConsumeServiceComponent } from './components/consume-service/consume-service.component';
import { environment } from '../environments/environment';

//home
import { HomeComponent } from './pages/home/home.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    //HomeComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor( ) {
    console.log(environment.env)
  }
}
