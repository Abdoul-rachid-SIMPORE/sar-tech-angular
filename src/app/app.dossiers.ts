import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Dossier {
  id: string;
  type: 'Public' | 'Privé';
  institution: string;
  filieres: string[];
  date: Date;
  statut: 'En attente' | 'Accepté' | 'Refusé';
}

@Component({
  selector: 'app-mes-dossiers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.dossiers.html',
  styleUrls: ['./app.dossiers.css']
})
export class DossiersComponent implements OnInit {
  
  // Variables pour la lettre d'admission
  lettreVisible = false;
  dossierSelectionne: any = null;
  dateDuJour = new Date();

  // Simulation des dossiers
  Dossiers: Dossier[] = [
    {
      id: 'SAR-2026-001',
      type: 'Public',
      institution: 'UV-BF',
      filieres: ['Génie Logiciel', 'Géomatique'],
      date: new Date('2026-02-01'),
      statut: 'En attente'
    },
    {
      id: 'SAR-2026-002',
      type: 'Privé',
      institution: 'Aube Nouvelle (ISIG)',
      filieres: ['Réseaux Informatiques'],
      date: new Date('2026-01-28'),
      statut: 'Accepté'
    }
  ];

  constructor() { }

  ngOnInit(): void { }

  // Gestion des couleurs des statuts
  getStatutClass(statut: string): string {
    switch (statut) {
      case 'Accepté': return 'status-success';
      case 'Refusé': return 'status-danger';
      default: return 'status-warning';
    }
  }

  // Fonctions pour la lettre d'admission
  voirLettre(dossier: any) {
    this.dossierSelectionne = dossier;
    this.lettreVisible = true;
  }
  imprimerLettre() {
  window.print();
}

  fermerLettre() {
    this.lettreVisible = false;
  }
}