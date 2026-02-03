
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  constructor(private router: Router) {}

  // Scroll para ver Projects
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
