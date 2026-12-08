import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarouselPopularesComponent } from './carousel-populares-component';

describe('CarouselPopularesComponent', () => {
  let component: CarouselPopularesComponent;
  let fixture: ComponentFixture<CarouselPopularesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselPopularesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarouselPopularesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
