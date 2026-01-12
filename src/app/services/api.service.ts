import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';

//rxjs
import { BehaviorSubject, catchError, Observable, share, shareReplay, tap, throwError } from 'rxjs';


interface ITask {
  id: string, 
  title: string,
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  //formato novo
  public name = signal('Gabrielly Gonçalves');

  //formato antigo para compartilhamento de dados
  public name$ = new BehaviorSubject('Gabrielly Gonçalves $')

  //constructor(private _http: HttpClient) { }

  #http = inject (HttpClient);
  #url = signal(environment.apiTask);

//GET e SET utilizando o signal
  //READ
  #setTaskList = signal<ITask[] | null>(null)
  get getTaskList(){
    return this.#setTaskList.asReadonly();
  }
  //ERROR READ
  #setTaskListError = signal<ITask[] | null>(null)
  get getTaskListError(){
    return this.#setTaskListError.asReadonly();
  }
  //fazendo chamada de HTTP
  //o Get tem que está tipado igual ao observable
  public httpTaskList$(): Observable<ITask[]> {
    this.#setTaskList.set(null)
    this.#setTaskListError.set(null)
    return this.#http.get<ITask[]>(this.#url()).pipe(
      shareReplay(),
      tap((res) => this.#setTaskList.set(res)), //mostrar o log
      catchError ( (error: HttpErrorResponse ) => {
        this.#setTaskListError.set(error.error.message);
        return throwError ( () => error);
      })
    )
  }

  
  //get id
  #setTaskId = signal<ITask | null>(null)
  get getTaskId(){
    return this.#setTaskId.asReadonly();
  }
  //ERROR
   #setTaskIdError = signal<ITask | null>(null)
  get getTaskIdError(){
    return this.#setTaskIdError.asReadonly();
  }
  public httpTaskId$( id: string ): Observable<ITask> {
    this.#setTaskId.set(null);
    this.#setTaskIdError.set(null);
    return this.#http.get<ITask>(`${this.#url()}/${id}`).pipe(
      shareReplay(),
      tap((res) => this.#setTaskId.set(res)),
      catchError ( (error: HttpErrorResponse ) => {
        this.#setTaskIdError.set(error.error.message);
        return throwError ( () => error);
      })
    )
  } 

  //CREATE
  #setTaskCreate = signal<ITask | null>(null)
  get getTaskCreate() {
    return this.#setTaskCreate.asReadonly();
  }
  //ERROR CREATE
  #setTaskCreateError = signal<ITask | null>(null)
  get getTaskCreateError(){
    return this.#setTaskCreateError.asReadonly();
  }
  public httpTaskCreate$( title: string ): Observable<ITask> {
    this.#setTaskCreateError.set(null)
    return this.#http.post<ITask>(this.#url(), { title }).pipe(
      shareReplay(),
      catchError ( (error: HttpErrorResponse ) => {
        this.#setTaskCreateError.set(error.error.message);
        return throwError ( () => error);
      })
    )
  }

    //UPDATE
  #setTaskUpdate = signal<ITask | null>(null)
  get getTaskUpdate() {
    return this.#setTaskUpdate.asReadonly();
  }
  //ERROR UPDATE
  #setTaskUpdateError = signal<ITask | null>(null)
  get getTaskUpdateError(){
    return this.#setTaskUpdateError.asReadonly();
  }
  public httpTaskUpdate$( id: string, title: string ): Observable<ITask> {
    this.#setTaskUpdateError.set(null)
    return this.#http.patch<ITask>(`${this.#url()}/${id}`, { title }).pipe(
      shareReplay(),
      catchError ( (error: HttpErrorResponse ) => {
        this.#setTaskUpdateError.set(error.error.message);
        return throwError ( () => error);
      })
    )
  }

  //DELETE
  #setTaskDelete = signal<ITask | null>(null)
  get getTaskDelete() {
    return this.#setTaskDelete.asReadonly();
  }
  //ERROR DELETE
  #setTaskDeleteError = signal<ITask | null>(null)
  get getTaskDeleteError(){
    return this.#setTaskDeleteError.asReadonly();
  }
  public httpTaskDelete$( id: string ): Observable<void> {
    this.#setTaskDeleteError.set(null)
    return this.#http.delete<void>(`${this.#url()}/${id}`, {}).pipe(
      shareReplay(),
      catchError ( (error: HttpErrorResponse ) => {
        this.#setTaskDeleteError.set(error.error.message);
        return throwError ( () => error);
      })
    )
  }

}
