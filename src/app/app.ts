import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent implements OnInit {
  
  // Tes Projets (issus du CV et de nos tests)
  projects = [
    {
      id: 1,
      title: 'Mon Portfolio Full Stack',
      description: 'Conception et développement d’un site moderne présentant mon parcours et mes réalisations.',
      technologies: 'Angular 18, Tailwind CSS',
      githubLink: 'https://github.com/votre-pseudo'
    },
    {
      id: 2,
      title: 'Analyseur de données CSV',
      description: 'Outil puissant pour traiter des fichiers de données et générer des statistiques en Java.',
      technologies: 'Java, Spring Batch',
      githubLink: '#'
    }
  ];

  // Tes Expériences (recopiées de ton CV)
  experiences = [
    {
      company: 'Infovisa',
      location: 'Lorient',
      period: 'Août 2021 - Septembre 2023',
      role: 'Développeur Full Stack (Alternance)',
      missions: [
        'Développement d’un portail web pour la prise de commande',
        'Maintenance et développement de nouvelles fonctionnalités sur un logiciel métier SaaS dédié au transport routier'
      ],
      stack: 'Jakarta EE, HTML/CSS/JS, Postgresql, Bootstrap'
    },
    {
      company: 'Mairie de Quimper',
      location: 'Quimper',
      period: 'Mai 2021 - Juin 2021',
      role: 'Développeur Full Stack (Stage)',
      missions: [
        'Évolution d’un logiciel d’exploitation de fichier issu d’un progiciel de gestion dans le domaine de l’enfance'
      ],
      stack: 'Windev'
    },
    {
      company: 'Mairie de Saint-Avé',
      location: 'Saint-Avé',
      period: 'Décembre 2019 - Janvier 2020',
      role: 'Développeur Full Stack (Stage)',
      missions: [
        'Conception d’une application web de gestion d’inventaire avec génération de QR code'
      ],
      stack: 'Php, MySQL'
    },
    {
      company: 'Préfecture',
      location: 'Vannes',
      period: 'Juin 2019 - Juin 2019',
      role: 'Développeur Full Stack (Stage)',
      missions: [
        'Intégration d’un système d’authentification dans un logiciel de visioconférence (Jitsi Meet Electron)'
      ],
      stack: 'Electron, Node JS'
    }
  ];

  formations = [
    {
      title: 'Mastère Manager de Solutions Digitales et Data (MS2D)',
      school: 'CCI | Lorient',
      period: '2021 - 2023'
    },
    {
      title: 'Licence Conception et Développement d’applications (CDA)',
      school: 'UBO | Brest',
      period: '2020 - 2021'
    },
    {
      title: 'BTS Services Informatiques aux Organisations (SIO)',
      school: 'Lycée Jean Chaptal | Quimper',
      period: '2018 - 2020',
      extra: 'Major de promotion'
    }
  ];

  hobbies = [
    {
      name: 'Football',
      description: 'Joueur en club pendant 15 ans. Esprit d’équipe et compétition.',
      icon: '⚽'
    },
    {
      name: 'Running',
      description: 'Passion récente - Objectif : Semi-marathon d’ici 6 mois.',
      icon: '🏃‍♂️'
    }
  ];

  ngOnInit(): void {
    console.log("Portfolio d'Alexandre chargé avec succès !");
  }

  isContactModalOpen = false; // La popup est fermée par défaut

  toggleContactModal() {
    this.isContactModalOpen = !this.isContactModalOpen;
  }

  isMenuOpen = false;

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}