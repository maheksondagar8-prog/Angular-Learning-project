import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementModuleComponent } from './placement-module.component';

describe('PlacementModuleComponent', () => {
  let component: PlacementModuleComponent;
  let fixture: ComponentFixture<PlacementModuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlacementModuleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlacementModuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
