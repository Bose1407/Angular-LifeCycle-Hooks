import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoServices } from '../todo-services';

@Component({
  selector: 'app-todo',
  imports: [CommonModule,FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo {
  todo = '';
  constructor(private todoServices : TodoServices) {}
  addTodo(){
    if(this.todo.length<1) return;
    this.todoServices.addTodos(this.todo);
    console.log(this.todo);
  }
}
