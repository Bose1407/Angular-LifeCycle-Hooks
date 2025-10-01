import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AfterContentInit } from './after-content-init';

describe('AfterContentInit', () => {
  let component: AfterContentInit;
  let fixture: ComponentFixture<AfterContentInit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AfterContentInit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AfterContentInit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
