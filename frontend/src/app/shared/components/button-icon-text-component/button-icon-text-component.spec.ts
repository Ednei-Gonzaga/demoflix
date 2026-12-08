import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonIconTextComponent } from './button-icon-text-component';

describe('ButtonIconTextComponent', () => {
  let component: ButtonIconTextComponent;
  let fixture: ComponentFixture<ButtonIconTextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonIconTextComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonIconTextComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
