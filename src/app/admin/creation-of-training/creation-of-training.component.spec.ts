import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreationOfTrainingComponent } from './creation-of-training.component';

describe('CreationOfTrainingComponent', () => {
  let component: CreationOfTrainingComponent;
  let fixture: ComponentFixture<CreationOfTrainingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreationOfTrainingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreationOfTrainingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
