import { Component, inject, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import SwaAuthService from '../../swa-auth-service';

@Component({
  selector: 'app-admin',
  imports: [RouterOutlet],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export default class Admin {
  private readonly authService = inject(SwaAuthService);

  readonly email = computed(() => this.authService.principal()?.userDetails);
}
