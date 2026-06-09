import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackersComponent } from './packer.component';

describe('PackerComponent', () => {
  let component: PackersComponent;
  let fixture: ComponentFixture<PackersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackersComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PackersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
