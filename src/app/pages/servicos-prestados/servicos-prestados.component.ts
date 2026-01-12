import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-servicos-prestados',
  imports: [],
  templateUrl: './servicos-prestados.component.html',
  styleUrl: './servicos-prestados.component.scss'
})
export class ServicosPrestadosComponent implements OnInit{
  #route = inject(ActivatedRoute);

  //resgatando parâmetros
  ngOnInit(): void{
    console.log(this.#route.snapshot.params['id']);
    this.#route.params.subscribe((res) => console.log(res['id']));

  }
}
