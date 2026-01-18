import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementHiringComponent } from './placement-hiring.component';

describe('PlacementHiringComponent', () => {
  let component: PlacementHiringComponent;
  let fixture: ComponentFixture<PlacementHiringComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlacementHiringComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlacementHiringComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
