import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './not-found.component.html',
})
export class NotFoundComponent {
  private router = inject(Router);
  currentUrl = this.router.url;

  reload() {
    window.location.reload();
  }
}
