import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HoldjobComponent } from './holdjob.component';

describe('HoldjobComponent', () => {
  let component: HoldjobComponent;
  let fixture: ComponentFixture<HoldjobComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HoldjobComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HoldjobComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
