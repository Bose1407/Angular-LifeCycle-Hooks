import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnInitComp } from './on-init-comp';

describe('OnInitComp', () => {
  let component: OnInitComp;
  let fixture: ComponentFixture<OnInitComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnInitComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnInitComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
