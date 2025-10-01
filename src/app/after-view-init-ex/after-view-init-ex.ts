import { AfterViewInit, Component, ElementRef, ViewChild, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-after-view-init-ex',
  imports: [],
  templateUrl: './after-view-init-ex.html',
  styleUrl: './after-view-init-ex.css'
})
export class AfterViewInitEx implements AfterViewInit {
  ngAfterViewInit(): void {
   this.inputElements.nativeElement.focus();
  }
  @ViewChild('inputElement') inputElements!: ElementRef;
}
