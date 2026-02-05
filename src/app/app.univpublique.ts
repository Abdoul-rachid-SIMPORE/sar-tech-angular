import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UniversiteService, Universite } from './universite.service';

@Component({
  selector: 'app-univpublique',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.univpublique.html',
  styleUrls: ['./app.univpublique.css']
})
export class UnivpubliqueComponent implements OnInit {
  
  listeUniversites: Universite[] = [];
  universiteSelectionnee: Universite | null = null;

  constructor(private univService: UniversiteService) { }

  ngOnInit(): void {
    // Récupération automatique de la liste via ton service
    this.listeUniversites = this.univService.getPubliques();
  }

  voirDetails(u: Universite) {
    this.universiteSelectionnee = u;
  }

  fermerDetails() {
    this.universiteSelectionnee = null;
  }
}