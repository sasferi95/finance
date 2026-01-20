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
import { MatSelectModule } from '@angular/material/select';
import { SpendingService } from '../../services/spending.service';
import { Spending, CreateSpendingRequest } from '../../models/spending.model';

@Component({
  selector: 'app-spending',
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
    MatProgressSpinnerModule,
    MatSelectModule
  ],
  templateUrl: './spending.component.html',
  styleUrls: ['./spending.component.scss']
})
export class SpendingComponent implements OnInit {
  form!: FormGroup;
  spendings: Spending[] = [];
  isLoading = false;
  editingId: number | null = null;
  displayedColumns: string[] = ['description', 'category', 'amount', 'isRecurring', 'date', 'actions'];
  categories = ['Food', 'Utilities', 'Entertainment', 'Health', 'Transport', 'Shopping', 'Other'];
  frequencies = ['daily', 'weekly', 'bi-weekly', 'monthly'];

  constructor(
    private fb: FormBuilder,
    private spendingService: SpendingService
  ) {
    this.createForm();
  }

  ngOnInit() {
    this.loadSpendings();
  }

  createForm() {
    this.form = this.fb.group({
      amount: ['', [Validators.required, Validators.min(0.01)]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      category: ['Other', Validators.required],
      isRecurring: [false],
      recurrenceFrequency: ['monthly'],
      date: [new Date().toISOString().split('T')[0], Validators.required],
      endDate: ['']
    });
  }

  loadSpendings() {
    this.isLoading = true;
    this.spendingService.getAll().subscribe({
      next: (data) => {
        this.spendings = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading spendings:', err);
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    if (!this.form.valid) return;

    const request: CreateSpendingRequest = {
      amount: this.form.value.amount,
      description: this.form.value.description,
      category: this.form.value.category,
      isRecurring: this.form.value.isRecurring,
      recurrenceFrequency: this.form.value.isRecurring ? this.form.value.recurrenceFrequency : null,
      date: this.form.value.date,
      endDate: this.form.value.endDate || null
    };

    if (this.editingId) {
      this.spendingService.update(this.editingId, request).subscribe({
        next: () => {
          this.loadSpendings();
          this.form.reset();
          this.editingId = null;
        },
        error: (err) => console.error('Error updating spending:', err)
      });
    } else {
      this.spendingService.create(request).subscribe({
        next: () => {
          this.loadSpendings();
          this.form.reset();
        },
        error: (err) => console.error('Error creating spending:', err)
      });
    }
  }

  edit(spending: Spending) {
    this.editingId = spending.id;
    this.form.patchValue({
      amount: spending.amount,
      description: spending.description,
      category: spending.category,
      isRecurring: spending.isRecurring,
      recurrenceFrequency: spending.recurrenceFrequency || 'monthly',
      date: spending.date.split('T')[0],
      endDate: spending.endDate ? spending.endDate.split('T')[0] : ''
    });
  }

  delete(id: number) {
    if (confirm('Are you sure you want to delete this spending?')) {
      this.spendingService.delete(id).subscribe({
        next: () => this.loadSpendings(),
        error: (err) => console.error('Error deleting spending:', err)
      });
    }
  }

  cancel() {
    this.editingId = null;
    this.form.reset();
  }

  getSubmitButtonText(): string {
    return this.editingId ? 'Update Spending' : 'Add Spending';
  }
}
