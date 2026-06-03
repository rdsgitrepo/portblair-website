import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreationOfInvestmentsComponent } from './creation-of-investments.component';

describe('CreationOfInvestmentsComponent', () => {
  let component: CreationOfInvestmentsComponent;
  let fixture: ComponentFixture<CreationOfInvestmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreationOfInvestmentsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreationOfInvestmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
