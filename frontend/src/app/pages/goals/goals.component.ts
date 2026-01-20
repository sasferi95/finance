import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-goals',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="page-container"><h1>Goals Management</h1><p>Goals management features coming soon...</p></div>',
  styles: ['.page-container { padding: 20px; }']
})
export class GoalsComponent {}
