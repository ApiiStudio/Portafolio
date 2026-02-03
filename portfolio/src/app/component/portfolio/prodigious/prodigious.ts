import { Component } from '@angular/core';
import { Header } from '../../../shared/header/header';

@Component({
  selector: 'app-prodigious',
  imports: [],
  templateUrl: './prodigious.html',
  styleUrl: './prodigious.css'
})
export class Prodigious {

  // Galeria
  images = [
  'assets/prodigious/amistosos.webp',
  'assets/prodigious/presentacion.webp',
  'assets/prodigious/roster.webp',
  'assets/prodigious/historia.webp',
  'assets/prodigious/amistosos-hist.webp',
  'assets/prodigious/expansion.webp',
];

// Abrir en grande
selected: string | null = null;

open(img: string) {
  this.selected = img;
}

close() {
  this.selected = null;
}

}
