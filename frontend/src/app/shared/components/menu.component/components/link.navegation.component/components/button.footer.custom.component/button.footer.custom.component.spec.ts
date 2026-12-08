import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonFooterCustomComponent } from './button.footer.custom.component';

describe('ButtonFooterCustomComponent', () => {
  let component: ButtonFooterCustomComponent;
  let fixture: ComponentFixture<ButtonFooterCustomComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonFooterCustomComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonFooterCustomComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
