import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { IncomeService } from '../../services/income.service';
import { SpendingService } from '../../services/spending.service';
import { PocketService } from '../../services/pocket.service';
import { Pocket } from '../../models/pocket.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressBarModule,
    MatDividerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  monthlyIncome = 0;
  monthlySpending = 0;
  totalSavings = 0;
  pockets: Pocket[] = [];
  isLoading = true;
  error: string | null = null;

  constructor(
    private incomeService: IncomeService,
    private spendingService: SpendingService,
    private pocketService: PocketService
  ) {}

  ngOnInit() {
    this.loadDashboard();
  }

  loadDashboard() {
    this.isLoading = true;
    this.error = null;

    this.incomeService.getMonthlyTotal().subscribe({
      next: (data) => {
        this.monthlyIncome = data.total;
      },
      error: (err) => {
        console.error('Error loading income:', err);
        this.error = 'Failed to load income data';
      }
    });

    this.spendingService.getMonthlyTotal().subscribe({
      next: (data) => {
        this.monthlySpending = data.total;
      },
      error: (err) => {
        console.error('Error loading spending:', err);
      }
    });

    this.pocketService.getAll().subscribe({
      next: (data) => {
        this.pockets = data;
        this.totalSavings = data.reduce((sum, p) => sum + p.currentBalance, 0);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading pockets:', err);
        this.error = 'Failed to load pockets data';
        this.isLoading = false;
      }
    });
  }

  getMonthlyBalance(): number {
    return this.monthlyIncome - this.monthlySpending;
  }

  getPocketProgress(pocket: Pocket): number {
    return pocket.targetBalance > 0 ? (pocket.currentBalance / pocket.targetBalance) * 100 : 0;
  }
}
