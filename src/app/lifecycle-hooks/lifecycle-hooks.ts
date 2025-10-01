import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lifecycle-hooks',
  imports: [FormsModule,CommonModule],
  templateUrl: './lifecycle-hooks.html',
  styleUrl: './lifecycle-hooks.css'
})
export class LifecycleHooks implements OnChanges {
  @Input() items =''
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['items']){
      console.log('Items changed:', changes['items']);
    }
  }

}
