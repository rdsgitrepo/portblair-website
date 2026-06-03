import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShopRentComponent } from './shop-rent.component';

describe('ShopRentComponent', () => {
  let component: ShopRentComponent;
  let fixture: ComponentFixture<ShopRentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShopRentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ShopRentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
