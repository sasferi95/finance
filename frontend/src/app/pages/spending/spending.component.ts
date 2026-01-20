import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spending',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="page-container"><h1>Spending Management</h1><p>Spending management features coming soon...</p></div>',
  styles: ['.page-container { padding: 20px; }']
})
export class SpendingComponent {}
