import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CareerAndTrainingComponent } from './career-and-training.component';

describe('CareerAndTrainingComponent', () => {
  let component: CareerAndTrainingComponent;
  let fixture: ComponentFixture<CareerAndTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CareerAndTrainingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CareerAndTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
