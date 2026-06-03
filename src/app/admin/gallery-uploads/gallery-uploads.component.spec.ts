import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GalleryUploadsComponent } from './gallery-uploads.component';

describe('GalleryUploadsComponent', () => {
  let component: GalleryUploadsComponent;
  let fixture: ComponentFixture<GalleryUploadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GalleryUploadsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GalleryUploadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
