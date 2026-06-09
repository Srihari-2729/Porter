import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntercityFareComponent } from './intercity-fare.component';

describe('IntercityFareComponent', () => {
  let component: IntercityFareComponent;
  let fixture: ComponentFixture<IntercityFareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntercityFareComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntercityFareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
