import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactFormReportComponent } from './contact-form-report.component';

describe('ContactFormReportComponent', () => {
  let component: ContactFormReportComponent;
  let fixture: ComponentFixture<ContactFormReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContactFormReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContactFormReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
