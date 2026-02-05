import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Pour le [ngModel] de la recherche
import { UniversiteService, Universite } from './universite.service';

@Component({
  selector: 'app-listeuniv',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.listeuniv.html',
  styleUrls: ['./app.listeuniv.css']
})
export class ListeunivComponent implements OnInit {
  
  toutesLesUniversites: Universite[] = [];
  recherche: string = '';
  filtreType: string = 'Tous';

  constructor(private univService: UniversiteService) { }

  ngOnInit(): void {
    // On combine les deux listes du service
    this.toutesLesUniversites = [
      ...this.univService.getPubliques(),
      ...this.univService.getPrivees()
    ];
  }

  // Logique de filtrage dynamique
  get universitesFiltrees() {
    return this.toutesLesUniversites.filter(u => {
      const matchNom = u.nom.toLowerCase().includes(this.recherche.toLowerCase());
      const matchType = this.filtreType === 'Tous' || u.type === this.filtreType;
      return matchNom && matchType;
    });
  }
}