import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShareholdersPatternComponent } from './shareholders-pattern.component';

describe('ShareholdersPatternComponent', () => {
  let component: ShareholdersPatternComponent;
  let fixture: ComponentFixture<ShareholdersPatternComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShareholdersPatternComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ShareholdersPatternComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
