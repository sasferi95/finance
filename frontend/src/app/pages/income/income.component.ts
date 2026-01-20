import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-income',
  standalone: true,
  imports: [CommonModule],
  template: '<div class="page-container"><h1>Income Management</h1><p>Income management features coming soon...</p></div>',
  styles: ['.page-container { padding: 20px; }']
})
export class IncomeComponent {}
