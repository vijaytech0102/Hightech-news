import { Component } from '@angular/core';

/**
 * FooterComponent
 * Displays footer with copyright and links
 */

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear: number = new Date().getFullYear();
}
