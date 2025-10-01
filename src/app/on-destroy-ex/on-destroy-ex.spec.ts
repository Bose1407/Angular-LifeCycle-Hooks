import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OnDestroyEx } from './on-destroy-ex';

describe('OnDestroyEx', () => {
  let component: OnDestroyEx;
  let fixture: ComponentFixture<OnDestroyEx>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnDestroyEx]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OnDestroyEx);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
