import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonOnlyOneIconeComponent } from './button.only.one.icone.component';

describe('ButtonOnlyOneIconeComponent', () => {
  let component: ButtonOnlyOneIconeComponent;
  let fixture: ComponentFixture<ButtonOnlyOneIconeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonOnlyOneIconeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonOnlyOneIconeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
