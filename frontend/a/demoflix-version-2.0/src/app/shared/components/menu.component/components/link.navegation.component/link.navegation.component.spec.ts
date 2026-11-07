import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinkNavegationComponent } from './link.navegation.component';

describe('LinkNavegationComponent', () => {
  let component: LinkNavegationComponent;
  let fixture: ComponentFixture<LinkNavegationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinkNavegationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LinkNavegationComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
