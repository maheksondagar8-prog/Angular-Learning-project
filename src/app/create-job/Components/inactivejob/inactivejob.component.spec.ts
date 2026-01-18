import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InactivejobComponent } from './inactivejob.component';

describe('InactivejobComponent', () => {
  let component: InactivejobComponent;
  let fixture: ComponentFixture<InactivejobComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InactivejobComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InactivejobComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
