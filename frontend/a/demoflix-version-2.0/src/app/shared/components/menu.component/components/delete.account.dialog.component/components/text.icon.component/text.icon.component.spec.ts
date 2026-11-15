import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextIconComponent } from './text.icon.component';

describe('TextIconComponent', () => {
  let component: TextIconComponent;
  let fixture: ComponentFixture<TextIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextIconComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextIconComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
