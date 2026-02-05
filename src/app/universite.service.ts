import { Injectable } from '@angular/core';

export interface Universite {
  id: string;
  nom: string;
  type: 'Public' | 'Privé';
  filieres: string[];
}

export interface ChoixFiliere {
  univNom: string;
  filiere: string;
}

@Injectable({
  providedIn: 'root'
})
export class UniversiteService {

  // Ton tableau d'universités (ne change pas)
  private universites: Universite[] = [
    { id: 'UVBF', nom: 'Université Virtuelle (UV-BF)', type: 'Public', filieres: ['Génie Logiciel', 'Réseaux & Télécoms', 'Cyber-sécurité', 'Data Science', 'E-commerce', 'Management Digital', 'Communication Multimédia'] },
    { id: 'UJKZ', nom: 'Université Joseph Ki-Zerbo', type: 'Public', filieres: ['Médecine', 'Droit', 'SEG', 'SVT', 'Lettres Modernes', 'Anglais', 'Histoire-Géo'] },
    { id: 'UTS', nom: 'Université Thomas Sankara (UTS)', type: 'Public', filieres: ['Économie Appliquée', 'Journalisme', 'Sciences Politiques', 'Comptabilité Contrôle Audit', 'Droit Public', 'Marketing', 'Gestion des Projets'] },
    { id: 'UNB', nom: 'Université Nazi Boni (Bobo)', type: 'Public', filieres: ['Agronomie', 'Génie Industriel', 'Électromécanique', 'Architecture', 'Informatique de Gestion', 'Physique Appliquée', 'Chimie'] },
    { id: 'AUB', nom: 'Aube Nouvelle (ISIG)', type: 'Privé', filieres: ['Génie Logiciel', 'Marketing Digital', 'RH', 'Finance-Compta', 'Réseaux Informatiques', 'Transport Logistique', 'Audit & Contrôle'] },
    { id: 'IAM', nom: 'Institut IAM', type: 'Privé', filieres: ['Management des Entreprises', 'Banque et Assurance', 'Communication Interne', 'Entreprenariat', 'Gestion des Conflits', 'Qualité-Hygiène-Sécurité', 'Marketing International'] },
    { id: 'EST', nom: 'École Supérieure de Technologie (EST)', type: 'Privé', filieres: ['Électronique Appliquée', 'Maintenance Informatique', 'Génie Civil', 'Topographie', 'Informatique Industrielle', 'Systèmes Embarqués', 'Robotique'] },
    { id: 'USTA', nom: 'Université Saint Dominique (USTA)', type: 'Privé', filieres: ['Pharmacie', 'Chirurgie Dentaire', 'Infirmier d\'État', 'Agronomie Tropicale', 'Économie du Développement', 'Bio-Médical', 'Action Sociale'] }
  ];

  // Le "Panier" global de l'étudiant
  private panierChoix: ChoixFiliere[] = [];

  constructor() { }

  getPubliques() { return this.universites.filter(u => u.type === 'Public'); }
  getPrivees() { return this.universites.filter(u => u.type === 'Privé'); }

  // --- NOUVELLE LOGIQUE DE GESTION ---

  getPanier(): ChoixFiliere[] {
    return this.panierChoix;
  }

  ajouterChoix(univNom: string, filiere: string): string {
    // 1. Vérifier si on a déjà atteint les 8 choix au TOTAL
    if (this.panierChoix.length >= 8) {
      return 'TOTAL_REACHED'; // Limite globale de 8 atteinte
    }

    // 2. Vérifier si on a déjà 2 choix dans CETTE université
    const countInThisUniv = this.panierChoix.filter(c => c.univNom === univNom).length;
    if (countInThisUniv >= 2) {
      return 'UNIV_LIMIT_REACHED'; // Limite de 2 par université atteinte
    }

    // 3. Vérifier si la filière est déjà sélectionnée
    const exists = this.panierChoix.find(c => c.univNom === univNom && c.filiere === filiere);
    if (exists) {
      return 'ALREADY_EXISTS';
    }

    // Si tout est OK, on ajoute
    this.panierChoix.push({ univNom, filiere });
    return 'SUCCESS';
  }

  retirerChoix(index: number) {
    this.panierChoix.splice(index, 1);
  }
}