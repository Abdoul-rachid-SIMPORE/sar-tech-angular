import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-campus',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './app.campus.html',
  styleUrls: ['./app.campus.css']
})
export class CampusComponent {
  // Tu pourras ajouter ici des fonctions au clic sur les cartes
}