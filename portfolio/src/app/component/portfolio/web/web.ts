import { AfterViewInit, Component, ElementRef } from '@angular/core';

@Component({
  selector: 'app-web',
  imports: [],
  templateUrl: './web.html',
  styleUrl: './web.css'
})
export class Web implements AfterViewInit{
  constructor(private el: ElementRef) {}

  // Renderizado de las Cards
  // Mismo problema que en graphic.ts
  ngAfterViewInit() {
    const cards = this.el.nativeElement.querySelectorAll('.project-card');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.2
    });

    cards.forEach((card: Element) => observer.observe(card));
  }
}
