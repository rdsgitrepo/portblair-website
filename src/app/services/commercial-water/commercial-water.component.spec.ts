import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommercialWaterComponent } from './commercial-water.component';

describe('CommercialWaterComponent', () => {
  let component: CommercialWaterComponent;
  let fixture: ComponentFixture<CommercialWaterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CommercialWaterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CommercialWaterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
