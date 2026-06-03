import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutPbsplComponent } from './about-pbspl.component';

describe('AboutPbsplComponent', () => {
  let component: AboutPbsplComponent;
  let fixture: ComponentFixture<AboutPbsplComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AboutPbsplComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AboutPbsplComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
