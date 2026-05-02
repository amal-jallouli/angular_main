import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvtDetailsComponent } from './evt-details.component';

describe('EvtDetailsComponent', () => {
  let component: EvtDetailsComponent;
  let fixture: ComponentFixture<EvtDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EvtDetailsComponent]
    });
    fixture = TestBed.createComponent(EvtDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
