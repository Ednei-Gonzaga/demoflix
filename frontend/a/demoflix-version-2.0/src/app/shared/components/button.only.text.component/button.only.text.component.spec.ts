import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonOnlyTextComponent } from './button.only.text.component';

describe('ButtonOnlyTextComponent', () => {
  let component: ButtonOnlyTextComponent;
  let fixture: ComponentFixture<ButtonOnlyTextComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonOnlyTextComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonOnlyTextComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
