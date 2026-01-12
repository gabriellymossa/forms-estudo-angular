import { Component, inject, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-novo-componente',
  imports: [],
  templateUrl: './novo-componente.component.html',
  styleUrl: './novo-componente.component.scss'
})
export class NovoComponenteComponent implements OnInit{
  #ApiService = inject(ApiService);


  ngOnInit(): void {
    console.log(this.#ApiService.name())

    this.#ApiService.name$.subscribe({
      next: (next) => console.log(next),
      error: (error) => console.log(error),
      complete: () => console.log('Completado!!'),
    });

    this.#ApiService.name$.next('Atribuindo novo valor ao subscribe')

    //atribuindo novo valor ao novo metodo de consumo de dados com Signal
    this.#ApiService.name.set('Atribuindo novo valor ao Signal')
    setTimeout(() => {
      console.log(this.#ApiService.name())
    }, 2000)
  }

}
