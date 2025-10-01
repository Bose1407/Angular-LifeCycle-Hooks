import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-on-destroy-ex',
  imports: [CommonModule,FormsModule],
  templateUrl: './on-destroy-ex.html',
  styleUrl: './on-destroy-ex.css'
})
export class OnDestroyEx implements OnDestroy ,OnInit{
  showcomponent = true;
  counter = 0

  ngOnInit(): void {
    setInterval(() => {
      this.counter++;
  },1000)
   
  }

  ngOnDestroy(): void {
    console.log('OnDestroy: Component is being destroyed after', this.counter, 'seconds');
  }
}
