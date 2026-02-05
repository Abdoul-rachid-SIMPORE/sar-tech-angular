import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UniversiteService, Universite } from './universite.service'; 

@Component({
  selector: 'app-dossierprive',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.dossierprive.html',
  styleUrls: ['./app.dossierprive.css']
})
export class DossierPriveComponent implements OnInit {
  // Déclarations
  privateForm!: FormGroup;
  isSubmitted = false;
  dateSoumission = new Date();
  statusDossier: string = 'En attente';

  universites: Universite[] = [];
  filieresDisponibles: string[] = [];

  constructor(
    private fb: FormBuilder,
    public univService: UniversiteService // Injecté en public pour l'accès HTML
  ) {}

  ngOnInit(): void {
    // 1. Récupération des universités privées uniquement
    this.universites = this.univService.getPrivees();

    // 2. Initialisation du formulaire avec validations
    this.privateForm = this.fb.group({
      ecole: ['', Validators.required],
      filiereChoisie: [''],
      numRecu: ['', [Validators.required, Validators.pattern('^[0-9]+$')]], // Uniquement des chiffres
      documentBac: [null, Validators.required]
    });

    // 3. Mise à jour des filières selon l'école sélectionnée
    this.privateForm.get('ecole')?.valueChanges.subscribe(univId => {
      const selected = this.universites.find(u => u.id === univId);
      this.filieresDisponibles = selected ? selected.filieres : [];
      this.privateForm.get('filiereChoisie')?.setValue('');
    });
  }

  /**
   * Ajoute une filière au panier global (Max 2/univ et Max 8 total)
   */
  ajouterFiliere() {
    const univId = this.privateForm.get('ecole')?.value;
    const univNom = this.universites.find(u => u.id === univId)?.nom || '';
    const filiere = this.privateForm.get('filiereChoisie')?.value;
    
    if (filiere && univNom) {
      const result = this.univService.ajouterChoix(univNom, filiere);
      
      // Gestion des retours du service
      if (result === 'ALREADY_EXISTS') {
        alert("⚠️ Cette filière est déjà dans votre liste.");
      } else if (result === 'UNIV_LIMIT_REACHED') {
        alert("🚫 Limite de 2 filières par établissement atteinte.");
      } else if (result === 'TOTAL_REACHED') {
        alert("🛑 Vous avez déjà atteint le quota total de 8 choix.");
      } else if (result === 'SUCCESS') {
        this.privateForm.get('filiereChoisie')?.setValue('');
      }
    }
  }

  /**
   * Retire un choix du panier global
   */
  retirer(index: number) {
    this.univService.retirerChoix(index);
  }

  /**
   * Gère la sélection du fichier scanner du BAC
   */
  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.privateForm.patchValue({ documentBac: file });
    }
  }

  /**
   * Validation finale de l'inscription
   */
  onRegister() {
    const nbChoix = this.univService.getPanier().length;

    if (this.privateForm.valid && nbChoix === 8) {
      this.isSubmitted = true;
      this.dateSoumission = new Date();
      window.scrollTo(0, 0);
    } else if (nbChoix !== 8) {
      alert(`Action impossible : Vous avez ${nbChoix}/8 vœux. Le dossier doit contenir exactement 8 choix.`);
    } else {
      alert("Veuillez remplir correctement tous les champs (Reçu, Fichier BAC, etc.).");
    }
  }

  /**
   * Impression du reçu
   */
  imprimer() { 
    window.print(); 
  }
}