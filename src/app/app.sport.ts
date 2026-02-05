import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Sport {
  id: number;
  nom: string;
  categorie: 'Collectif' | 'Individuel' | 'Combat';
  image: string;
  description: string;
  placesRestantes: number;
  estInscrit: boolean;
}

@Component({
  selector: 'app-sport',
  standalone: true,
  imports: [CommonModule], // Obligatoire pour le *ngFor
  templateUrl: './app.sport.html',
  styleUrls: ['./app.sport.css']
})
export class SportComponent implements OnInit {
  
  filtreActuel: string = 'Tous';

  sports: Sport[] = [
    { id: 1, nom: 'Football', categorie: 'Collectif', image: '⚽', description: 'Équipe universitaire.', placesRestantes: 5, estInscrit: false },
    { id: 2, nom: 'Basketball', categorie: 'Collectif', image: '🏀', description: 'Tournois le weekend.', placesRestantes: 12, estInscrit: false },
    { id: 3, nom: 'Karaté', categorie: 'Combat', image: '🥋', description: 'Cours d\'arts martiaux.', placesRestantes: 8, estInscrit: false },
    { id: 4, nom: 'Athlétisme', categorie: 'Individuel', image: '🏃', description: 'Stade universitaire.', placesRestantes: 20, estInscrit: false }
  ];

  constructor() { }

  ngOnInit(): void { }

  // Utilisation de "get" pour que la variable soit accessible directement dans le HTML
  get sportsFiltres() {
    if (this.filtreActuel === 'Tous') {
      return this.sports;
    }
    return this.sports.filter(s => s.categorie === this.filtreActuel);
  }

  setFiltre(cat: string) {
    this.filtreActuel = cat;
  }

  sInscrire(sport: Sport) {
    if (sport.placesRestantes > 0 && !sport.estInscrit) {
      sport.estInscrit = true;
      sport.placesRestantes--;
    }
  }
}