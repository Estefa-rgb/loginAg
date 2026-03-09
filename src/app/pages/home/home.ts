import { Component, inject } from '@angular/core';
import { AuthService } from '../../auth-service';
import {Router} from '@angular/router'
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-home',
  imports: [
    MatToolbarModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  currentUserInitials(): string {
    const user = this.auth.currentUser();
    return user ? user.name.substring(0, 3).toUpperCase() : '';
  }

  logout(): void{
    this.auth.logout();
    this.router.navigateByUrl('login');
  }
}
