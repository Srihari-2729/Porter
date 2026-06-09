import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BikeFareComponent } from './bike-fare.component';

describe('BikeFareComponent', () => {
  let component: BikeFareComponent;
  let fixture: ComponentFixture<BikeFareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BikeFareComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BikeFareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
