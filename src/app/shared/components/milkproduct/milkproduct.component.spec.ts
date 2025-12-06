import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MilkproductComponent } from './milkproduct.component';

describe('MilkproductComponent', () => {
  let component: MilkproductComponent;
  let fixture: ComponentFixture<MilkproductComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MilkproductComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MilkproductComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
