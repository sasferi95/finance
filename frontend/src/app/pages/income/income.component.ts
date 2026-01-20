import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { IncomeService } from '../../services/income.service';
import { Income, CreateIncomeRequest } from '../../models/income.model';

@Component({
  selector: 'app-income',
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
    MatCheckboxModule,
    MatTableModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './income.component.html',
  styleUrls: ['./income.component.scss']
})
export class IncomeComponent implements OnInit {
  form!: FormGroup;
  incomes: Income[] = [];
  isLoading = false;
  editingId: number | null = null;
  displayedColumns: string[] = ['description', 'amount', 'isRecurring', 'startDate', 'actions'];

  constructor(
    private fb: FormBuilder,
    private incomeService: IncomeService
  ) {
    this.createForm();
  }

  ngOnInit() {
    this.loadIncomes();
  }

  createForm() {
    this.form = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0.01)]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      isRecurring: [false],
      startDate: [new Date().toISOString().split('T')[0], Validators.required],
      endDate: ['']
    });
  }

  loadIncomes() {
    this.isLoading = true;
    this.incomeService.getAll().subscribe({
      next: (data) => {
        this.incomes = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading incomes:', err);
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    if (!this.form.valid) return;

    const request: CreateIncomeRequest = {
      amount: this.form.value.amount,
      description: this.form.value.description,
      isRecurring: this.form.value.isRecurring,
      startDate: this.form.value.startDate,
      endDate: this.form.value.endDate || null
    };

    if (this.editingId) {
      this.incomeService.update(this.editingId, request).subscribe({
        next: () => {
          this.loadIncomes();
          this.form.reset();
          this.editingId = null;
        },
        error: (err) => console.error('Error updating income:', err)
      });
    } else {
      this.incomeService.create(request).subscribe({
        next: () => {
          this.loadIncomes();
          this.form.reset();
        },
        error: (err) => console.error('Error creating income:', err)
      });
    }
  }

  edit(income: Income) {
    this.editingId = income.id;
    this.form.patchValue({
      amount: income.amount,
      description: income.description,
      isRecurring: income.isRecurring,
      startDate: income.startDate.split('T')[0],
      endDate: income.endDate ? income.endDate.split('T')[0] : ''
    });
  }

  delete(id: number) {
    if (confirm('Are you sure you want to delete this income?')) {
      this.incomeService.delete(id).subscribe({
        next: () => this.loadIncomes(),
        error: (err) => console.error('Error deleting income:', err)
      });
    }
  }

  cancel() {
    this.editingId = null;
    this.form.reset();
  }

  getSubmitButtonText(): string {
    return this.editingId ? 'Update Income' : 'Add Income';
  }
}
