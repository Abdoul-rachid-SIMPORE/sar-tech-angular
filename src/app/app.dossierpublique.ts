import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UniversiteService, Universite } from './universite.service'; 

@Component({
  selector: 'app-dossier-publique',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.dossierpublique.html',
  styleUrls: ['./app.dossierpublique.css']
})
export class DossierPubliqueComponent implements OnInit {
  // Déclarations des variables pour le formulaire et l'état
  dossierForm!: FormGroup;
  isSubmitted = false;
  dateSoumission = new Date();
  statusDossier: string = 'En attente'; 
  
  // Listes pour la sélection
  universites: Universite[] = [];
  filieresDisponibles: string[] = [];

  constructor(
    private fb: FormBuilder,
    public univService: UniversiteService // Injection du service en 'public' pour le HTML
  ) {}

  ngOnInit(): void {
    // 1. Charger les universités publiques au démarrage
    this.universites = this.univService.getPubliques();

    // 2. Initialiser le formulaire réactif
    this.dossierForm = this.fb.group({
      univ: ['', Validators.required],
      filiereChoisie: ['', Validators.required]
    });

    // 3. Écouter les changements d'université pour mettre à jour les filières
    this.dossierForm.get('univ')?.valueChanges.subscribe(univId => {
      const selected = this.universites.find(u => u.id === univId);
      this.filieresDisponibles = selected ? selected.filieres : [];
      
      // Réinitialiser la filière choisie quand on change d'université
      this.dossierForm.get('filiereChoisie')?.setValue('');
    });
  }

  /**
   * Ajoute la filière sélectionnée au panier global du service
   */
  ajouterFiliere() {
    const univId = this.dossierForm.get('univ')?.value;
    const univNom = this.universites.find(u => u.id === univId)?.nom || '';
    const filiere = this.dossierForm.get('filiereChoisie')?.value;
    
    if (filiere && univNom) {
      // Appel au service qui contient la logique des 8 choix
      const result = this.univService.ajouterChoix(univNom, filiere);
      
      if (result === 'ALREADY_EXISTS') {
        alert("⚠️ Vous avez déjà choisi cette filière.");
      } else if (result === 'UNIV_LIMIT_REACHED') {
        alert("🚫 Limite atteinte : 2 filières maximum par université.");
      } else if (result === 'TOTAL_REACHED') {
        alert("🛑 Quota complet : Vous avez déjà vos 8 choix.");
      } else if (result === 'SUCCESS') {
        // Optionnel : on peut vider le champ filière après l'ajout
        this.dossierForm.get('filiereChoisie')?.setValue('');
      }
    }
  }

  /**
   * Supprime un choix du panier via son index
   */
  retirer(index: number) {
    this.univService.retirerChoix(index);
  }

  /**
   * Soumission finale du dossier
   */
  onSubmit() {
    const totalChoix = this.univService.getPanier().length;

    // On vérifie si le formulaire est valide ET si on a exactement 8 choix
    if (this.dossierForm.valid && totalChoix === 8) {
      this.isSubmitted = true;
      this.dateSoumission = new Date(); // On capture l'heure exacte de l'envoi
      window.scrollTo(0, 0); // Remonte en haut de page pour voir le reçu
    } else if (totalChoix < 8) {
      alert(`Il vous manque encore ${8 - totalChoix} choix pour valider votre dossier.`);
    }
  }

  /**
   * Fonction d'impression du reçu
   */
  imprimer() { 
    window.print(); 
  }
}