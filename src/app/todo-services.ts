import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoServices {
  ListOfTodos: string[] = [];

  private todosource = new BehaviorSubject<string[]>(["Todo 1"]);
  todo$ = this.todosource.asObservable();


  constructor() { }
  addTodos(todo: string){
    const current = this.todosource.value
    this.todosource.next([...current, todo])
  }
  getTodos(){
    return this.todo$;
  }

}
