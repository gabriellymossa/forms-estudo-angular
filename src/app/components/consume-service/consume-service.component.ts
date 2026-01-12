import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NovoComponenteComponent } from '../novo-componente/novo-componente.component';
import { ApiService } from '../../services/api.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { concatMap } from 'rxjs';

@Component({
  selector: 'app-consume-service',
  imports: [ CommonModule, NovoComponenteComponent],
  templateUrl: './consume-service.component.html',
  styleUrl: './consume-service.component.scss'
})
export class ConsumeServiceComponent implements OnInit{

  //---Novo formarto de injetar dependências ---//
//  #ApiService = inject(ApiService);

  //---Antigo formarto de injetar dependências ---//
//  constructor ( 
//  private _apiService: ApiService 
//){}

//  ngOnInit(): void {
    //---consumindo dado com signal---//
//    console.log(this.#ApiService.name())

    //---consumindo com RXJS---//
//    this.#ApiService.name$.subscribe({
//      next: (next) => console.log(next),
//      error: (error) => console.log(error),
//      complete: () => console.log('Completado!!'),
//    });

//    setTimeout(() => {
//      console.log(this.#ApiService.name())
//    }, 2000)

//  } 

  #apiService = inject(ApiService);

//  public getTask$ = toSignal( this.#ApiService.httpListTask$());
  
  public getTaskList = this.#apiService.getTaskList;

  public getTaskId = this.#apiService.getTaskId;
  
  public getTaskListError = this.#apiService.getTaskListError;
  public getTaskIdError = this.#apiService.getTaskIdError;
  public getTaskCreateError = this.#apiService.getTaskCreateError;
  public getTaskUpdateError = this.#apiService.getTaskUpdateError;
  public getTaskDeleteError = this.#apiService.getTaskDeleteError;


  ngOnInit(): void {
    this.#apiService.httpTaskList$().subscribe();
    this.#apiService.httpTaskId$('hDMjrTSL8zvl4BQMwJLL').subscribe();
  }

  public httpTaskCreate( title: string){
    return this.#apiService
    .httpTaskCreate$( title )
    .pipe(concatMap( () => this.#apiService.httpTaskList$()))
    .subscribe();
  }

  public httpTaskUpdate( id: string, title: string){
    return this.#apiService
    .httpTaskUpdate$( id, title )
    .pipe(concatMap( () => this.#apiService.httpTaskList$()))
    .subscribe();
  }

  public httpTaskDelete( id: string){
    return this.#apiService
    .httpTaskDelete$( id )
    .pipe(concatMap( () => this.#apiService.httpTaskList$()))
    .subscribe();
  }
}
