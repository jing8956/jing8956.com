import { Component } from '@angular/core';
import { AuthService } from '@christianacca/angular-swa-auth';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent {
  constructor(private authService: AuthService) {
    this.email = authService.currentUser$.pipe(map(c => c?.userDetails))
  }

  email: Observable<string | undefined>
  logout() { this.authService.logout("/") }
}
