import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonRigthCustomComponent } from './button.rigth.custom.component';

describe('ButtonRigthCustomComponent', () => {
  let component: ButtonRigthCustomComponent;
  let fixture: ComponentFixture<ButtonRigthCustomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonRigthCustomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonRigthCustomComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
