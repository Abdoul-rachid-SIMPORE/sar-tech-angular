import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Important pour la barre de recherche
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './app.navbar.html',
  styleUrls: ['./app.navbar.css']
})
export class NavbarComponent {
  isMenuOpen = false;
  showNavbar = false;
  rechercheGlobale: string = '';

  // Simulation de données pour la recherche interne
  suggestions = [
    { nom: 'Inscription Public', lien: '/dossierpublique' },
    { nom: 'Inscription Privé', lien: '/dossierprive' },
    { nom: 'Football & Sport', lien: '/sport' },
    { nom: 'Théâtre & Culture', lien: '/culture' },
    { nom: 'Annuaire Universités', lien: '/annuaire' },
    { nom: 'Mes Candidatures', lien: '/dossiers' }
  ];

  resultatsFiltres: any[] = [];

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.showNavbar = event.urlAfterRedirects !== '/' && event.urlAfterRedirects !== '';
    });
  }

  // Fonction de recherche en temps réel
  chercher() {
    if (this.rechercheGlobale.length > 1) {
      this.resultatsFiltres = this.suggestions.filter(s => 
        s.nom.toLowerCase().includes(this.rechercheGlobale.toLowerCase())
      );
    } else {
      this.resultatsFiltres = [];
    }
  }

  allerA(lien: string) {
    this.router.navigate([lien]);
    this.rechercheGlobale = ''; // Réinitialise la recherche
    this.resultatsFiltres = [];
  }

  toggleMenu() { this.isMenuOpen = !this.isMenuOpen; }
  logout() { this.router.navigate(['/']); }
}