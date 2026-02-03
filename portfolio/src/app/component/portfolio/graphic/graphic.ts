import { AfterViewInit, Component, ElementRef } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-graphic',
  imports: [RouterLink],
  templateUrl: './graphic.html',
  styleUrl: './graphic.css'
})
export class Graphic implements AfterViewInit {
    constructor(private el: ElementRef) {}

  ngAfterViewInit() {

    // Renderizado de Cards ???
    // Revisar NO FUNCIONA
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
