import { Component, ElementRef, viewChild, AfterViewInit, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer implements AfterViewInit {

  @ViewChild('footerEl') footerEl!: ElementRef;

  roles = ['Frontend Developer', 'Graphic Designer'];
  displayedText = '';
  roleIndex = 0;
  charIndex = 0;
  isDeleting = false;
  started = false;

  // Animación Developer/Designer
  ngAfterViewInit() {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !this.started) {
          this.started = true;
          this.typeLoop();
        }
      },
      {threshold: 0.4}
    );

    observer.observe(this.footerEl.nativeElement);
  }

  typeLoop(){
    const current = this.roles[this.roleIndex];
    const speed = this.isDeleting ? 40 : 80;

    if (!this.isDeleting) {
      this.displayedText = current.slice(0, this.charIndex++);
      if (this.charIndex > current.length) {
        setTimeout(() => this.isDeleting = true, 1200);
      }
    } else {
      this.displayedText = current.slice(0, this.charIndex--);
      if (this.charIndex === 0) {
        this.isDeleting = false;
        this.roleIndex = (this.roleIndex + 1) % this.roles.length; 
      }
    }

    setTimeout(() => this.typeLoop(), speed);
  }

  // Seteo Año para copy
  year = new Date().getFullYear();

  constructor(private router: Router) {}

  // Scroll para Projects
  scrollToProject(event: Event) {

    event.preventDefault();

    const scrollToEl = () => {
      const target = document.getElementById('project');
      if (!target) return;
      const nav = document.querySelector('nav');
      const navHeight = nav ? (nav as HTMLElement).offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    };

    if (document.getElementById('project')) {
      scrollToEl();
      return;
    }

    this.router.navigate(['/'], { fragment: 'project' }).then(() => {
      setTimeout(() => scrollToEl(), 50);
    }).catch(() => {
      window.location.href = '/#project';
    });
  }
}
