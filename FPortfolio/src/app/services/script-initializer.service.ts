// script-initializer.service.ts
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

declare var $: any;
declare var AOS: any;

@Injectable({
  providedIn: 'root'
})
export class ScriptInitializerService {

  constructor(@Inject(PLATFORM_ID) private platformId: any) {}

  initializeScripts() {
    if (isPlatformBrowser(this.platformId)) {
      // Initialize AOS
      if (typeof AOS !== 'undefined') {
        AOS.init({
          duration: 1000,
          easing: 'ease-in-out',
          once: true
        });
      }

      // Initialize carousels with a slight delay to ensure DOM is ready
      setTimeout(() => {
        this.initializeCarousels();
      }, 100);
    }
  }

  private initializeCarousels() {
    // Initialize logo carousel
    if (typeof $.fn.owlCarousel !== 'undefined') {
      $('.logo-slider').owlCarousel({
        items: 4,
        loop: true,
        margin: 30,
        autoplay: true,
        autoplayTimeout: 2000,
        autoplayHoverPause: true,
        responsive: {
          0: { items: 2 },
          768: { items: 3 },
          992: { items: 4 }
        }
      });
    }

    // Initialize testimonial carousel
    if (typeof $.fn.owlCarousel !== 'undefined') {
      $('.testimonial-slider').owlCarousel({
        items: 1,
        loop: true,
        margin: 30,
        autoplay: true,
        autoplayTimeout: 5000,
        autoplayHoverPause: true
      });
    }
  }
}