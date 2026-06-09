import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackerFareComponent } from './packer-fare.component';

describe('PackerFareComponent', () => {
  let component: PackerFareComponent;
  let fixture: ComponentFixture<PackerFareComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackerFareComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackerFareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
