import { Component, inject } from '@angular/core';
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

  // --- NOUVELLE FONCTION ---
  onForgotPassword() {
    const emailValue = this.authForm.get('email')?.value;
    const emailControl = this.authForm.get('email');

    if (emailControl?.valid && emailValue) {
      // Simulation d'envoi
      alert(`Succès ! Un lien de réinitialisation a été envoyé à : ${emailValue}`);
    } else {
      // Si l'email est vide ou invalide
      alert("Veuillez saisir une adresse email valide pour recevoir le lien de récupération.");
      emailControl?.markAsTouched(); // Colore le champ en rouge si tu as du CSS pour les erreurs
    }
  }

  onSubmit() {
    if (this.authForm.valid) {
      this.router.navigate(['/campus']);
    }
  }
}