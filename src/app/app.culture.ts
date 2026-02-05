import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Evenement {
  id: number;
  titre: string;
  type: 'Théâtre' | 'Musique' | 'Conférence' | 'Cinéma';
  date: Date;
  lieu: string;
  image: string;
  places: number;
  estReserve: boolean;
}

@Component({
  selector: 'app-culture',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.culture.html',
  styleUrls: ['./app.culture.css']
})
export class CultureComponent implements OnInit {

  evenements: Evenement[] = [
    { 
      id: 1, titre: 'Nuit de la Poésie', type: 'Théâtre', 
      date: new Date('2026-03-15T20:00:00'), lieu: 'Amphi A600',
      image: '🎭', places: 50, estReserve: false 
    },
    { 
      id: 2, titre: 'Jazz Campus Festival', type: 'Musique', 
      date: new Date('2026-03-20T18:30:00'), lieu: 'Jardin Central',
      image: '🎷', places: 150, estReserve: false 
    },
    { 
      id: 3, titre: 'Débat : IA et Société', type: 'Conférence', 
      date: new Date('2026-03-22T14:00:00'), lieu: 'Salle des Actes',
      image: '🎤', places: 30, estReserve: false 
    },
    { 
      id: 4, titre: 'Ciné-Club : Moolaade', type: 'Cinéma', 
      date: new Date('2026-03-25T19:00:00'), lieu: 'CENASA',
      image: '🎬', places: 100, estReserve: false 
    }
  ];

  constructor() { }

  ngOnInit(): void { }

  reserver(event: Evenement) {
    if (event.places > 0 && !event.estReserve) {
      event.estReserve = true;
      event.places--;
      alert(`Ticket réservé pour : ${event.titre}. Présentez-vous 15 min avant.`);
    }
  }
}