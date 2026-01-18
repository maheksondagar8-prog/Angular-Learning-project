import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementJobseekerComponent } from './placement-jobseeker.component';

describe('PlacementJobseekerComponent', () => {
  let component: PlacementJobseekerComponent;
  let fixture: ComponentFixture<PlacementJobseekerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PlacementJobseekerComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PlacementJobseekerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
