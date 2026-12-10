import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimpleLoadingComponent } from './simple-loading-component';

describe('SimpleLoadingComponent', () => {
  let component: SimpleLoadingComponent;
  let fixture: ComponentFixture<SimpleLoadingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimpleLoadingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SimpleLoadingComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
