import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatejobFilterComponent } from './createjob-filter.component';

describe('CreatejobFilterComponent', () => {
  let component: CreatejobFilterComponent;
  let fixture: ComponentFixture<CreatejobFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreatejobFilterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatejobFilterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
