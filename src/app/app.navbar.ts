import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './app.navbar.html',
  styleUrls: ['./app.navbar.css']
})
export class NavbarComponent {
  // On reçoit l'état de visibilité depuis App.ts
  @Input() showNavbar: boolean = false;

  // Variables pour la recherche
  rechercheGlobale: string = '';
  isMenuOpen: boolean = false;
  
  // Exemple de données pour la recherche
  services = [
    { nom: 'Mes Dossiers', lien: '/dossiers' },
    { nom: 'Annuaire', lien: '/annuaire' },
    { nom: 'Campus', lien: '/campus' },
    { nom: 'Profil', lien: '/profil' }
  ];
  resultatsFiltres: any[] = [];

  private router = inject(Router);

  // Gestion du menu mobile
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // Logique de recherche
  chercher() {
    if (!this.rechercheGlobale.trim()) {
      this.resultatsFiltres = [];
      return;
    }
    this.resultatsFiltres = this.services.filter(s => 
      s.nom.toLowerCase().includes(this.rechercheGlobale.toLowerCase())
    );
  }

  // Navigation depuis la recherche
  allerA(lien: string) {
    this.router.navigate([lien]);
    this.rechercheGlobale = '';
    this.resultatsFiltres = [];
    this.isMenuOpen = false;
  }

  // Fonction de déconnexion
  logout() {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userType');
    // On force le rechargement pour réinitialiser l'état complet
    window.location.href = '/login'; 
  }
}