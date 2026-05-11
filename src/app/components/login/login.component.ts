import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username    = '';
  password    = '';
  showPass    = false;
  error       = signal('');
  loading     = signal(false);

  constructor(
    private auth: AuthService,
    private router: Router
  ) {
    if (this.auth.isLoggedIn()) {
      this.router.navigate(['/']);
    }
  }

  togglePassword(): void {
    this.showPass = !this.showPass;
  }

  onSubmit(): void {
    this.error.set('');

    if (!this.username || !this.password) {
      this.error.set('Please enter both username and password.');
      return;
    }

    this.loading.set(true);

    // Simulate network delay
    setTimeout(() => {
      const success = this.auth.login(this.username, this.password);
      this.loading.set(false);

      if (success) {
        this.router.navigate(['/']);
      } else {
        this.error.set('Invalid username or password. Please try again.');
      }
    }, 1000);
  }
}