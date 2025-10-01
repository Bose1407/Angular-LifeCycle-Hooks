import { Component, ContentChildren, ElementRef, QueryList } from '@angular/core';
import { ɵEmptyOutletComponent } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-after-content-init',
  imports: [CommonModule, ɵEmptyOutletComponent,FormsModule],
  templateUrl: './after-content-init.html',
  styleUrl: './after-content-init.css'
})
export class AfterContentInit implements AfterContentInit {
  @ContentChildren('messageContent') messageContents!: QueryList<ElementRef>;
  
  ngAfterContentInit(): void {
    this.messageContents.forEach((content) => {
      console.log('Projected content:', content.nativeElement.textContent);
    });
  }

}
