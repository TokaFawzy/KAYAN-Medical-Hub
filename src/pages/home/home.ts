import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Services } from '../services/services';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
    logoActive = false;

  animateLogo() {
    this.logoActive = false;
    setTimeout(() => this.logoActive = true, 10);
    setTimeout(() => this.logoActive = false, 900);
  }
}
