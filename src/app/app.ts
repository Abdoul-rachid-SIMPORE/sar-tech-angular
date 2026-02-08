import { Component, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common'; // Ajout de isPlatformBrowser
import { RouterOutlet, Router } from '@angular/router';
import { LoginComponent } from './app.login'; 
import { NavbarComponent } from './app.navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, LoginComponent, NavbarComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'sar-tech';
  isLoggedIn: boolean = false;
  userType: 'prive' | 'public' | null = null;

  // On injecte l'ID de la plateforme pour savoir si on est sur le navigateur ou le serveur
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);

  constructor() {
    this.checkSession();
  }

  checkSession(): void {
    // On vérifie si on est dans le navigateur avant d'accéder au localStorage
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('userToken');
      const type = localStorage.getItem('userType');
      
      this.isLoggedIn = !!token;
      this.userType = type as 'prive' | 'public';
    }
  }

  onLoginSuccess(type: 'prive' | 'public'): void {
    this.isLoggedIn = true;
    this.userType = type;
    
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('userToken', 'active');
      localStorage.setItem('userType', type);
    }
    
    // Redirection selon le type
    const destination = type === 'prive' ? '/dossierprive' : '/dossierpublique';
    this.router.navigate([destination]);
    console.log(`SAR-TECH : Connecté en tant que ${type}`);
  }

  logout(): void {
    this.isLoggedIn = false;
    this.userType = null;
    
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('userToken');
      localStorage.removeItem('userType');
    }
    this.router.navigate(['/login']);
  }
}