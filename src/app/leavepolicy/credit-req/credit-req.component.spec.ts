import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreditReqComponent } from './credit-req.component';

describe('CreditReqComponent', () => {
  let component: CreditReqComponent;
  let fixture: ComponentFixture<CreditReqComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreditReqComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreditReqComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
