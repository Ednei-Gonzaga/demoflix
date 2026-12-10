import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextArrowButtonComponent } from './text-arrow-button-component';

describe('TextArrowButtonComponent', () => {
  let component: TextArrowButtonComponent;
  let fixture: ComponentFixture<TextArrowButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextArrowButtonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextArrowButtonComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
