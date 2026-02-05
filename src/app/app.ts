import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './app.login'; // Vérifie bien que le nom de la classe est 'Login'
import { CampusComponent } from './app.campus';
import { DossiersComponent } from './app.dossiers';
import {NavbarComponent} from './app.navbar';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterLink, RouterLinkActive,NavbarComponent], // On ajoute Login ici
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'sar-tech';

  // Gestion de la barre de recherche longue
  onSearch(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    console.log('Recherche globale Sar-Tech :', inputElement.value);
  }
}