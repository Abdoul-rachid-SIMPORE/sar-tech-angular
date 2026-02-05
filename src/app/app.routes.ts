// 

import { Routes } from '@angular/router';
import { LoginComponent } from './app.login';
import { CampusComponent } from './app.campus';
import { InscriptionComponent } from './app.inscription';
import { DossierPubliqueComponent } from './app.dossierpublique';
import { DossierPriveComponent } from './app.dossierprive';
import { DossiersComponent } from './app.dossiers';
import { SportComponent } from './app.sport';
import { CultureComponent } from './app.culture';
import { UnivpubliqueComponent } from './app.univpublique';
import { UnivpriveComponent } from './app.univprive';
import { ListeunivComponent } from './app.listeuniv';
import path from 'path';

export const routes: Routes = [
  // 1. Authentification (Page d'accueil par défaut)
  { path: '', component: LoginComponent },
  
  // 2. Navigation principale du Campus
  { path: 'campus', component: CampusComponent },
  { path: 'inscription', component: InscriptionComponent },
  { path: 'dossiers', component: DossiersComponent },

  // 3. Formulaires d'inscription
  { path: 'dossierpublique', component: DossierPubliqueComponent },
  { path: 'dossierprive', component: DossierPriveComponent },

  // 4. Exploration et Annuaire (Modules Universités)
  { path: 'annuaire', component: ListeunivComponent },
  { path: 'univpublique', component: UnivpubliqueComponent },
  { path: 'univprive', component: UnivpriveComponent },
  // {path: 'listeuniv', component: ListeunivComponent},
  // 5. Vie Étudiante
  { path: 'sport', component: SportComponent },
  { path: 'culture', component: CultureComponent },

  // 6. Sécurité (TOUJOURS EN DERNIER)
  // Redirige vers le login si l'URL n'existe pas
  { path: '**', redirectTo: '' }
];