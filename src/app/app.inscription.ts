import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './app.inscription.html',
  styleUrls: ['./app.inscription.css']
})
export class InscriptionComponent {
  // Logique supplémentaire si besoin plus tard
}