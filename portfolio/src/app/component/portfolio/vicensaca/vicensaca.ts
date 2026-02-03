import { Component, AfterViewInit } from '@angular/core';
import { Header } from '../../../shared/header/header';

@Component({
  selector: 'app-vicensaca',
  imports: [],
  templateUrl: './vicensaca.html',
  styleUrl: './vicensaca.css'
})
export class Vicensaca implements AfterViewInit {

  // Animación entrada
  ngAfterViewInit() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    const logoItems = document.querySelectorAll('.logo-item');
    logoItems.forEach((item) => {
      observer.observe(item);
    });

    // Observer para el grid del logo
    const gridObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-grid');
          gridObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    const gridElement = document.querySelector('.logo-stage .grid');
    if (gridElement) {
      gridObserver.observe(gridElement);
    }
  }

}
