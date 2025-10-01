import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfterViewInitEx } from './after-view-init-ex';

describe('AfterViewInitEx', () => {
  let component: AfterViewInitEx;
  let fixture: ComponentFixture<AfterViewInitEx>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfterViewInitEx]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfterViewInitEx);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
