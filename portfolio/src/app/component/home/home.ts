import { Component } from '@angular/core';
import { Header } from '../../shared/header/header';
import { Footer } from '../../shared/footer/footer';
import { Web } from '../portfolio/web/web';
import { Graphic } from '../portfolio/graphic/graphic';

@Component({
  selector: 'app-home',
  imports: [Web, Graphic],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  email = 'viceensanchh@gmail.com';
  showToast = false;
  copied = false;
  showCVDropdown = false;

  // Copiar Email
  copyEmail(): void{
    if (this.copied) return;

    navigator.clipboard.writeText(this.email).then(() =>{
      this.copied = true;
      this.showToast = true;

      setTimeout(() => {
        this.showToast = false;
      }, 2000);

      setTimeout(() => {
        this.copied = false;
      }, 2500);
    });
  }

  // Desplegar CV
  toggleCVDropdown(): void {
    this.showCVDropdown = !this.showCVDropdown;
  }
}
