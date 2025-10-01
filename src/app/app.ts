import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Todo } from "./todo/todo";
import { List } from "./list/list";
import { LifecycleHooks } from './lifecycle-hooks/lifecycle-hooks';
import { FormsModule } from '@angular/forms';
import { OnInitComp } from './on-init-comp/on-init-comp';
import { DoCheckComp } from './do-check-comp/do-check-comp';
import { AfterContentInit } from './after-content-init/after-content-init';
import { AfterViewInitEx } from './after-view-init-ex/after-view-init-ex';
import { OnDestroyEx } from './on-destroy-ex/on-destroy-ex';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LifecycleHooks,FormsModule,OnInitComp,DoCheckComp,AfterContentInit,AfterViewInitEx,OnDestroyEx],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  showcomponent = true;
  parentitem ='';

  protected readonly title = signal('Todo');
}
