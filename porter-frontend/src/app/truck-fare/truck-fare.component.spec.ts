import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TruckFareComponent } from './truck-fare.component';

describe('TruckFareComponent', () => {
  let component: TruckFareComponent;
  let fixture: ComponentFixture<TruckFareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TruckFareComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TruckFareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
