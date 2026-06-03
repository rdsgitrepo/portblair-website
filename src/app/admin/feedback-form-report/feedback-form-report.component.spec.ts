import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeedbackFormReportComponent } from './feedback-form-report.component';

describe('FeedbackFormReportComponent', () => {
  let component: FeedbackFormReportComponent;
  let fixture: ComponentFixture<FeedbackFormReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FeedbackFormReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FeedbackFormReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
