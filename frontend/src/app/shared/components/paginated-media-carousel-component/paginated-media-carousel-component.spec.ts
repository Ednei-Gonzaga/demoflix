import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginatedMediaCarouselComponent } from './paginated-media-carousel-component';

describe('PaginatedMediaCarouselComponent', () => {
  let component: PaginatedMediaCarouselComponent;
  let fixture: ComponentFixture<PaginatedMediaCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginatedMediaCarouselComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginatedMediaCarouselComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
