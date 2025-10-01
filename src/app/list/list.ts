import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TodoServices } from '../todo-services';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-list',
  imports: [CommonModule,],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List implements OnInit {
  constructor(private todoServices : TodoServices) { }

  ListTodos:string[]=[];

  ngOnInit(): void {
    this.todoServices.todo$.subscribe(res=>{
      this.ListTodos=res;
    });
  }

}
