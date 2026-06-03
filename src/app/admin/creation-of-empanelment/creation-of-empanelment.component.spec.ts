import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreationOfEmpanelmentComponent } from './creation-of-empanelment.component';

describe('CreationOfEmpanelmentComponent', () => {
  let component: CreationOfEmpanelmentComponent;
  let fixture: ComponentFixture<CreationOfEmpanelmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreationOfEmpanelmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreationOfEmpanelmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
