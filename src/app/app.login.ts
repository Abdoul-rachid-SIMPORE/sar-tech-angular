import { Component, inject, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.login.html',
  styleUrls: ['./app.login.css']
})
export class LoginComponent {
  // On précise que l'événement envoie maintenant une chaîne ('prive' ou 'public')
  @Output() loginSuccess = new EventEmitter<'prive' | 'public'>(); 

  authForm: FormGroup;
  isLoginMode = false;
  private fb = inject(FormBuilder);
  private router = inject(Router);

  constructor() {
    this.authForm = this.fb.group({
      nom: ['', [Validators.required]],
      prenom: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    if (this.isLoginMode) {
      this.authForm.get('nom')?.clearValidators();
      this.authForm.get('prenom')?.clearValidators();
    } else {
      this.authForm.get('nom')?.setValidators([Validators.required]);
      this.authForm.get('prenom')?.setValidators([Validators.required]);
    }
    this.authForm.get('nom')?.updateValueAndValidity();
    this.authForm.get('prenom')?.updateValueAndValidity();
  }

  onForgotPassword() {
    const emailValue = this.authForm.get('email')?.value;
    const emailControl = this.authForm.get('email');
    if (emailControl?.valid && emailValue) {
      alert(`Succès ! Un lien de réinitialisation a été envoyé à : ${emailValue}`);
    } else {
      alert("Veuillez saisir une adresse email valide.");
      emailControl?.markAsTouched();
    }
  }

  onSubmit() {
    if (this.authForm.valid) {
      const email = this.authForm.get('email')?.value;
      
      // LOGIQUE DE DÉTECTION (Exemple simple) :
      // On décide ici si l'élève va vers le privé ou le public
      let typeEleve: 'prive' | 'public' = 'public';
      
      if (email.includes('prive')) {
        typeEleve = 'prive';
      }

      console.log(`Connexion en tant qu'élève : ${typeEleve}`);
      
      // 1. On envoie le type au composant parent (App.ts)
      this.loginSuccess.emit(typeEleve); 
      
      // 2. Redirection automatique vers la bonne page
      const routeDestination = typeEleve === 'prive' ? '/dossierprive' : '/dossierpublique';
      this.router.navigate([routeDestination]); 
    }
  }
}