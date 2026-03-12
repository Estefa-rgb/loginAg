import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Sidebarmenu } from '../../shared/sidebarmenu/sidebarmenu';
import { AuthService } from '../../auth-service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-layout',
  imports: [
    RouterOutlet,
    Sidebarmenu,
    MatToolbarModule,
    // mad menu y mad icon
    MatMenuModule,
    MatIconModule
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {
  private auth = inject(AuthService);
  private router = inject(Router);

  currentUserInitials(): string {
      const user = this.auth.currentUser();
      return user ? user.name.substring(0, 2).toUpperCase() : '';
    }
    

  currentUserName(): string {
    const user = this.auth.currentUser();
    return user ? user.name : '';
  }

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('login');
  }

}
