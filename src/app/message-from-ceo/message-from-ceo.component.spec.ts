import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageFromCeoComponent } from './message-from-ceo.component';

describe('MessageFromCeoComponent', () => {
  let component: MessageFromCeoComponent;
  let fixture: ComponentFixture<MessageFromCeoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MessageFromCeoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MessageFromCeoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
