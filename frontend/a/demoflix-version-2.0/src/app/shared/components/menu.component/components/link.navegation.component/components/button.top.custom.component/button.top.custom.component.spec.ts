import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonTopCustomComponent } from './button.top.custom.component';

describe('ButtonTopCustomComponent', () => {
  let component: ButtonTopCustomComponent;
  let fixture: ComponentFixture<ButtonTopCustomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonTopCustomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonTopCustomComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
