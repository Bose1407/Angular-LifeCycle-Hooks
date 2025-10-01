import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-on-init-comp',
  imports: [],
  templateUrl: './on-init-comp.html',
  styleUrl: './on-init-comp.css'
})
export class OnInitComp implements OnInit {
  ngOnInit(): void {
    this.message="This message is set in ngOnInit lifecycle hook";
  }
  message ='';


}
