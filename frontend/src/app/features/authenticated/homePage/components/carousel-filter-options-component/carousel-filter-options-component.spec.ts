import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarouselFilterOptionsComponent } from './carousel-filter-options-component';

describe('CarouselFilterOptionsComponent', () => {
  let component: CarouselFilterOptionsComponent;
  let fixture: ComponentFixture<CarouselFilterOptionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselFilterOptionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarouselFilterOptionsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
