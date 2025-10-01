import { Component, DoCheck } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-do-check-comp',
  imports: [FormsModule,],
  templateUrl: './do-check-comp.html',
  styleUrl: './do-check-comp.css'
})
export class DoCheckComp implements DoCheck {
  message :string ='previous message';
  prev='previous message';
  ngDoCheck(): void {
    if(this.message !== this.prev){
      console.log('DoCheck: message changed to', this.message);
      this.prev=this.message;
    }
  }

}
