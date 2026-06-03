import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WaterAndConservancyComponent } from './water-and-conservancy.component';

describe('WaterAndConservancyComponent', () => {
  let component: WaterAndConservancyComponent;
  let fixture: ComponentFixture<WaterAndConservancyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WaterAndConservancyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WaterAndConservancyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
