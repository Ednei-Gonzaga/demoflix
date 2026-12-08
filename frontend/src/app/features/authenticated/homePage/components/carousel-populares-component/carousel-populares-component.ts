import { Component, computed, effect, input, signal } from '@angular/core';
import { CardHeroComponent } from './components/card-hero-component/card-hero-component';
import { ArrowButtonComponent } from '../../../../../shared/components/arrow-button-component/arrow-button-component';
import { DataCardHero } from '../../models/caroulsel-populares-model';
import { TMDBMediaResume } from '../../../../../../core/tmdb/models/responses/tmdb-media-model';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-carousel-populares-component',
  imports: [CardHeroComponent, ArrowButtonComponent, NgClass],
  templateUrl: './carousel-populares-component.html',
  styleUrl: './carousel-populares-component.css',
})
export class CarouselPopularesComponent {
    constructor(){
    effect(() => {
      const dataCompleted = this.dataCarouel().map((cardHero, index) => {
      
        return {
        ...cardHero,
        isHidden: index === 0 ? false : true
      } as DataCardHero
    })

      this.dataCompletedCarousel.set(dataCompleted);
      this.intervalCharge();
    })
  }
  
  dataCarouel = input.required<TMDBMediaResume[]>();

  protected isArrowHidden = signal<boolean>(true);

  
  protected dataCompletedCarousel = signal<DataCardHero[]>([]);


  //metodos
  alterDisplayCardHero(type: 'left' | 'right'): void {
    
    const totalItems = this.dataCompletedCarousel().length;
    const indexSelected = this.dataCompletedCarousel().findIndex(cardHero => !cardHero.isHidden);

    const o = this.dataCompletedCarousel().map((cardHero, index) => {
      
      if(type =='left' && indexSelected != 0){
        return {
          ...cardHero,
          isHidden: index === indexSelected - 1 ? false : true
        }
      }else if(type == 'right' && indexSelected != totalItems - 1){
        return {
          ...cardHero,
          isHidden: index === indexSelected + 1 ? false : true
        }
      }else{
        return cardHero;
      }


    })
 
    this.dataCompletedCarousel.set(o);
    this.intervalCharge()


  }

  // Metodos para auteração do carrossel automaticamente
  private chargeAutomaticCardHero: any = '';
  
  private intervalCharge(){
    clearInterval(this.chargeAutomaticCardHero);

    this.chargeAutomaticCardHero = setInterval(() => {
    const totalItems = this.dataCompletedCarousel().length;
    const indexSelected = this.dataCompletedCarousel().findIndex(cardHero => !cardHero.isHidden);

    const cardHeroCompleted = this.dataCompletedCarousel().map((cardHero, index) => {
      if( indexSelected != totalItems - 1){
        return {
          ...cardHero,
          isHidden: index === indexSelected + 1 ? false : true
        }
      }
      else{
        return {
          ...cardHero,
          isHidden: index === 0 ? false:true
        }
      }
    })

    this.dataCompletedCarousel.set(cardHeroCompleted);
  }, 15000)
  }

  startScreen = signal<number>(0);

  teste(event: PointerEvent){
    this.startScreen.set(event.clientX)
  }

  teste2(event: PointerEvent){
    const endScreen = event.clientX;

    console.log(this.startScreen() - endScreen)
    
    if(this.startScreen() - endScreen < 50){
      this.alterDisplayCardHero('left')
    }
    
    if(this.startScreen() - endScreen > -50){
      this.alterDisplayCardHero('right')
    }
  
  }

}
