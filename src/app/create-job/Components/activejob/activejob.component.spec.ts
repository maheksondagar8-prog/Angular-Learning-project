import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivejobComponent } from './activejob.component';

describe('ActivejobComponent', () => {
  let component: ActivejobComponent;
  let fixture: ComponentFixture<ActivejobComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ActivejobComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ActivejobComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
