import { Component, effect, inject } from '@angular/core';
import { MenuComponent } from '../../../shared/components/menu.component/menu.component';
import { HomeContentService } from './services/home-content-service';
import { HomeSectionsService } from './services/home-sections-service';
import { NAVEGATION_OPTIONS_MENU } from '../../../../core/menu/constants/menu-links-constants';
import { toSignal } from '@angular/core/rxjs-interop';
import { CarouselPopularesComponent } from './components/carousel-populares-component/carousel-populares-component';

@Component({
  selector: 'app-home-page-component',
  imports: [MenuComponent, CarouselPopularesComponent],
  templateUrl: './home.page.component.html',
  styleUrl: './home.page.component.css',
})
export class HomePageComponent {
  protected homeContentService = inject(HomeContentService);
  sections = inject(HomeSectionsService);

  homePageContent = toSignal(this.sections.homePageContent, {initialValue: {populares: [], movies: [], series: []}})

  constructor(){
    effect(() => {
      console.log(this.homePageContent())
    })
  }
  
  fetchMediaSectionsFromHomePage(optionSelected: NAVEGATION_OPTIONS_MENU){
    this.homeContentService.optionMenuSelected.set(optionSelected)
    
    switch(optionSelected){
      case NAVEGATION_OPTIONS_MENU.HOME:

        this.sections.navigationSubject.next(NAVEGATION_OPTIONS_MENU.HOME);
        break;

      case NAVEGATION_OPTIONS_MENU.MOVIE:
        
        this.sections.navigationSubject.next(NAVEGATION_OPTIONS_MENU.MOVIE);
        break;

      case NAVEGATION_OPTIONS_MENU.TV:

         this.sections.navigationSubject.next(NAVEGATION_OPTIONS_MENU.TV);
        break;

    }


  }
}
