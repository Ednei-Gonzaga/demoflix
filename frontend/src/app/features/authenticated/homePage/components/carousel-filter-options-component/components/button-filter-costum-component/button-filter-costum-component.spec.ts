import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonFilterCostumComponent } from './button-filter-costum-component';

describe('ButtonFilterCostumComponent', () => {
  let component: ButtonFilterCostumComponent;
  let fixture: ComponentFixture<ButtonFilterCostumComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonFilterCostumComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonFilterCostumComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
