import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { GoalService } from '../../services/goal.service';
import { PocketService } from '../../services/pocket.service';
import { Goal, CreateGoalRequest } from '../../models/goal.model';
import { Pocket } from '../../models/pocket.model';

@Component({
  selector: 'app-goals',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatProgressBarModule
  ],
  templateUrl: './goals.component.html',
  styleUrls: ['./goals.component.scss']
})
export class GoalsComponent implements OnInit {
  form!: FormGroup;
  goals: Goal[] = [];
  pockets: Pocket[] = [];
  isLoading = false;
  editingId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private goalService: GoalService,
    private pocketService: PocketService
  ) {
    this.createForm();
  }

  ngOnInit() {
    this.loadPockets();
    this.loadGoals();
  }

  createForm() {
    this.form = this.fb.group({
      pocketId: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(5)]],
      targetAmount: ['', [Validators.required, Validators.min(100)]],
      targetDate: ['']
    });
  }

  loadPockets() {
    this.pocketService.getAll().subscribe({
      next: (data) => {
        this.pockets = data;
      },
      error: (err) => console.error('Error loading pockets:', err)
    });
  }

  loadGoals() {
    this.isLoading = true;
    this.goalService.getAll().subscribe({
      next: (data) => {
        this.goals = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading goals:', err);
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    if (!this.form.valid) return;

    const request: CreateGoalRequest = {
      pocketId: this.form.value.pocketId,
      description: this.form.value.description,
      targetAmount: this.form.value.targetAmount,
      targetDate: this.form.value.targetDate || null
    };

    if (this.editingId) {
      this.goalService.update(this.editingId, request).subscribe({
        next: () => {
          this.loadGoals();
          this.form.reset();
          this.editingId = null;
        },
        error: (err) => console.error('Error updating goal:', err)
      });
    } else {
      this.goalService.create(request).subscribe({
        next: () => {
          this.loadGoals();
          this.form.reset();
        },
        error: (err) => console.error('Error creating goal:', err)
      });
    }
  }

  edit(goal: Goal) {
    this.editingId = goal.id;
    this.form.patchValue({
      pocketId: goal.pocketId,
      description: goal.description,
      targetAmount: goal.targetAmount,
      targetDate: goal.targetDate ? goal.targetDate.split('T')[0] : ''
    });
  }

  delete(id: number) {
    if (confirm('Are you sure you want to delete this goal?')) {
      this.goalService.delete(id).subscribe({
        next: () => this.loadGoals(),
        error: (err) => console.error('Error deleting goal:', err)
      });
    }
  }

  cancel() {
    this.editingId = null;
    this.form.reset();
  }

  getSubmitButtonText(): string {
    return this.editingId ? 'Update Goal' : 'Create Goal';
  }

  getPocketName(pocketId: number): string {
    return this.pockets.find(p => p.id === pocketId)?.name || 'Unknown Pocket';
  }

  getGoalProgress(goal: Goal): number {
    const pocket = this.pockets.find(p => p.id === goal.pocketId);
    if (!pocket || goal.targetAmount === 0) return 0;
    return (pocket.currentBalance / goal.targetAmount) * 100;
  }

  isGoalCompleted(goal: Goal): boolean {
    return goal.isCompleted;
  }

  getEstimatedDate(goal: Goal): string {
    if (goal.estimatedFulfillmentDate) {
      const date = new Date(goal.estimatedFulfillmentDate);
      return date.toLocaleDateString();
    }
    return 'N/A';
  }
}
