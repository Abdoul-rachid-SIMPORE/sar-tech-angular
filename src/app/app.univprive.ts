import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UniversiteService, Universite } from './universite.service';

@Component({
  selector: 'app-univprive',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.univprive.html',
  styleUrls: ['./app.univprive.css']
})
export class UnivpriveComponent implements OnInit {
  
  listePrivees: Universite[] = [];
  ecoleSelectionnee: Universite | null = null;

  constructor(private univService: UniversiteService) { }

  ngOnInit(): void {
    // On récupère uniquement les écoles privées du service
    this.listePrivees = this.univService.getPrivees();
  }

  voirDetails(u: Universite) {
    this.ecoleSelectionnee = u;
  }

  fermerDetails() {
    this.ecoleSelectionnee = null;
  }
}