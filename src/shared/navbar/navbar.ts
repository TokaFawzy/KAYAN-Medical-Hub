
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  menuOpen = false;
  logoActive = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  animateLogo() {
    this.logoActive = false;
    setTimeout(() => this.logoActive = true, 10);
    setTimeout(() => this.logoActive = false, 900);
  }
}
