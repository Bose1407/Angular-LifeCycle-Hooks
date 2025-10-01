import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoCheckComp } from './do-check-comp';

describe('DoCheckComp', () => {
  let component: DoCheckComp;
  let fixture: ComponentFixture<DoCheckComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoCheckComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoCheckComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
