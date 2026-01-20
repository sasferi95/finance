import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pockets',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="page-container"><h1>Pockets Management</h1><p>Pockets management features coming soon...</p></div>',
  styles: ['.page-container { padding: 20px; }']
})
export class PocketsComponent {}
