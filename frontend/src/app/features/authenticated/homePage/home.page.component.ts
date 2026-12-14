import { Component, computed, effect, inject, signal } from '@angular/core';
import { MenuComponent } from '../../../shared/components/menu.component/menu.component';
import { HomeContentService } from './services/home-content-service';
import { HomeSectionsService } from './services/home-sections-service';
import { NAVEGATION_OPTIONS_MENU } from '../../../../core/menu/constants/menu-links-constants';
import { toSignal } from '@angular/core/rxjs-interop';
import { CarouselPopularesComponent } from './components/carousel-populares-component/carousel-populares-component';
import { CardLoadingComponent } from '../../../shared/components/card.loading.component/card.loading.component';
import { tap } from 'rxjs';
import { PageLoadingService } from '../../../shared/components/card.loading.component/service/page.loading.service';
import { CarouselFilterOptionsComponent } from './components/carousel-filter-options-component/carousel-filter-options-component';
import { MEDIA_FILTER } from './constants/carousel-filter-options';
import { MediaSectionComponent } from './components/media-section-component/media-section-component';
import { SimpleLoadingComponent } from '../../../shared/components/simple-loading-component/simple-loading-component';
import { FooterComponent } from '../../../shared/components/footer-component/footer-component';
import { PaginatedMediaCarouselComponent } from '../../../shared/components/paginated-media-carousel-component/paginated-media-carousel-component';
import { HomeMediaPaginationService } from './services/home-media-pagination-service';

@Component({
  selector: 'app-home-page-component',
  imports: [MenuComponent, CarouselPopularesComponent, CardLoadingComponent, CarouselFilterOptionsComponent, MediaSectionComponent, SimpleLoadingComponent, FooterComponent, PaginatedMediaCarouselComponent],
  templateUrl: './home.page.component.html',
  styleUrl: './home.page.component.css',
})
export class HomePageComponent {
  protected homeContentService = inject(HomeContentService);
  private pageLoadingService = inject(PageLoadingService);
  protected sectionsService = inject(HomeSectionsService);
  protected resetCardFilter = signal<boolean>(false);
  private timeOutCardFilter: any = "";
  private homeMediaPagination = inject(HomeMediaPaginationService);


  fetchMediaSectionsFromHomePage(optionSelected: NAVEGATION_OPTIONS_MENU){
    this.resetCarouselFilter();

    this.homeContentService.optionMenuSelected.set(optionSelected)
    this.sectionsService.hasReceivedContent.set(false);

    this.sectionsService.linkNavegationSelected.set(optionSelected);
    this.sectionsService.navegationSubject.next('linkNavegation');
  }

  filterMediaOnHomePage(filterSelected: MEDIA_FILTER){
    this.sectionsService.filterSelected.set(filterSelected);
    this.sectionsService.hasReceivedContent.set(false);

    this.sectionsService.navegationSubject.next('filter')
  }


  private resetCarouselFilter(){
    this.sectionsService.filterSelected.set(MEDIA_FILTER.TODOS)
    clearTimeout(this.timeOutCardFilter);
    this.resetCardFilter.set(true);
    
    this.timeOutCardFilter = setTimeout(() => {
      this.resetCardFilter.set(false);
    }, 10)



  }

  constructor(){
    this.pageLoadingService.updateMessage('Buscando Catálogo...','Aguarde enquanto buscamos catálogo...');}
}
