import { AfterViewInit, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';

// Interfaz del logofolio
interface LogoLink {
  text: string;
  url: string;
}

interface LogoItem {
  title: string;
  paragraphs: string[];
  link?: LogoLink;
  logo: string;
  mockups: string;
  layout: 'left' | 'right';
}

// Interfaz Falería
interface PersonalLogo {
  title: string;
  image: string;
}

@Component({
  selector: 'app-logofolio',
  imports: [],
  templateUrl: './logofolio.html',
  styleUrl: './logofolio.css'
})
export class Logofolio implements AfterViewInit {

  @ViewChildren('logoBlock') blocks!: QueryList<ElementRef>;
  visibleLogos: boolean[] = [];

  // Cargar en el Index
  ngAfterViewInit() {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLElement).dataset['index']
            );
            this.visibleLogos[index] = true;
          }
        });
      },
      { threshold: 0.2 }
    );

    this.blocks.forEach((block, i) => {
      this.visibleLogos[i] = false;
      observer.observe(block.nativeElement);
    });
  }

  title = 'Logofolio';
  titleChars = this.title.split('');
  // Logofolio
  logos: LogoItem[] = [
    {
      title: 'Turify',
      paragraphs: [
        'Imagotipo desarrollado para una empresa dedicada al turismo, con una identidad visual moderna y minimalista.',
        'La tipografía sans-serif y el detalle gráfico en forma de aleta refuerzan una imagen fresca, dinámica y orientada a entornos digitales.',
        'Proyecto realizado para las Olimpiadas de ETP 2025 del INET'
      ],
      logo: '/assets/logos/turify.webp',
      mockups: '/assets/logos/turify-mockups.webp',
      layout: 'left'
    },
    {
      title: 'KRONOX ESPORTS',
      paragraphs: [
        'Marca creada para un equipo competitivo chileno, con una identidad fuerte y dominante dentro del entorno gaming.',
        'El dragón estilizado y la paleta en naranja vibrante transmiten liderazgo, energía y mentalidad competitiva.'
      ],
      logo: '/assets/logos/kronox.webp',
      mockups: '/assets/logos/kronox-mockups.webp',
      layout: 'right'
    },
    {
      title: 'Virtus',
      paragraphs: [
        'Identidad orientada a representar valores de disciplina, honor y fortaleza a través de un símbolo de inspiración espartana.',
        'El uso del dorado y una composición equilibrada buscan proyectar una imagen sólida y de carácter institucional.'
      ],
      logo: '/assets/logos/virtus.webp',
      mockups: '/assets/logos/virtus-mockups.webp',
      layout: 'right'
    },
    {
      title: 'Dalla Team',
      paragraphs: [
        'Emblema inspirado en la estética de escudos deportivos, pensado para generar una identidad fuerte y cohesionada.',
        'Las montañas y estrellas simbolizan superación, pertenencia y objetivos elevados dentro del equipo.'
      ],
      logo: '/assets/logos/dalla.webp',
      mockups: '/assets/logos/dalla-mockups.webp',
      layout: 'left'
    },
    {
      title: 'FT ESPORTS',
      paragraphs: [
        'Identidad minimalista basada en un monograma geométrico de estilo contemporáneo.',
        'El uso monocromático prioriza la forma y permite una aplicación versátil en entornos digitales.'
      ],
      logo: '/assets/logos/ft.webp',
      mockups: '/assets/logos/ft-mockups.webp',
      layout: 'right'
    },
    {
      title: 'EZGIF ESPORTS',
      paragraphs: [
        'Marca construida desde una estética clásica del gaming, con un diseño tipo badge de alto impacto visual.',
        'La paleta en amarillo, negro y blanco refuerza la energía y la sensación de velocidad.'
      ],
      logo: '/assets/logos/ezgif.webp',
      mockups: '/assets/logos/ezgif-mockups.webp',
      layout: 'left'
    },
    {
      title: 'Patagonia Apple',
      paragraphs: [
        'Identidad que fusiona el universo tecnológico con el paisaje natural, combinando la silueta de una manzana con formas montañosas.',
        'La marca busca transmitir innovación, pertenencia regional y confianza.'
      ],
      logo: '/assets/logos/apple.webp',
      mockups: '/assets/logos/apple-mockups.webp',
      layout: 'left'
    },
    {
      title: 'Promo 25 ETP',
      paragraphs: [
        'Logotipo desarrollado para la Promo 25 de la Escuela N° 713, con una estética urbana y juvenil.',
        'El diseño busca representar identidad grupal y destacar a los egresados frente a otras promociones.'
      ],
      logo: '/assets/logos/promo.webp',
      mockups: '/assets/logos/promo-mockups.webp',
      layout: 'right'
    }
  ];

  // Galería
  personalLogos: PersonalLogo[] = [
    {
      title: 'Acuatic Team',
      image: '/assets/logos/acuatic.webp',
    },
    {
      title: 'Calfu Mahuida',
      image: '/assets/logos/calfu.webp',
    },
    {
      title: 'Dragon (práctica)',
      image: '/assets/logos/dragon.webp',
    },
    {
      title: 'GCT Esports (práctica)',
      image: '/assets/logos/GCT.webp',
    },
    {
      title: 'Joda Promos #01',
      image: '/assets/logos/joda.webp',
    },
    {
      title: 'Red Sea Thieves',
      image: '/assets/logos/redsea.webp',
    },
  ];
}
