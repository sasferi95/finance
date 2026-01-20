import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { PocketService } from '../../services/pocket.service';
import { Pocket, CreatePocketRequest } from '../../models/pocket.model';

@Component({
  selector: 'app-pockets',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatProgressBarModule
  ],
  templateUrl: './pockets.component.html',
  styleUrls: ['./pockets.component.scss']
})
export class PocketsComponent implements OnInit {
  form!: FormGroup;
  pockets: Pocket[] = [];
  isLoading = false;
  editingId: number | null = null;
  colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e'];

  constructor(
    private fb: FormBuilder,
    private pocketService: PocketService
  ) {
    this.createForm();
  }

  ngOnInit() {
    this.loadPockets();
  }

  createForm() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      targetBalance: ['', [Validators.required, Validators.min(100)]],
      color: ['#3498db']
    });
  }

  loadPockets() {
    this.isLoading = true;
    this.pocketService.getAll().subscribe({
      next: (data) => {
        this.pockets = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading pockets:', err);
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    if (!this.form.valid) return;

    const request: CreatePocketRequest = {
      name: this.form.value.name,
      description: this.form.value.description,
      targetBalance: this.form.value.targetBalance,
      color: this.form.value.color
    };

    if (this.editingId) {
      this.pocketService.update(this.editingId, request).subscribe({
        next: () => {
          this.loadPockets();
          this.form.reset();
          this.editingId = null;
        },
        error: (err) => console.error('Error updating pocket:', err)
      });
    } else {
      this.pocketService.create(request).subscribe({
        next: () => {
          this.loadPockets();
          this.form.reset();
        },
        error: (err) => console.error('Error creating pocket:', err)
      });
    }
  }

  edit(pocket: Pocket) {
    this.editingId = pocket.id;
    this.form.patchValue({
      name: pocket.name,
      description: pocket.description,
      targetBalance: pocket.targetBalance,
      color: pocket.color
    });
  }

  delete(id: number) {
    if (confirm('Are you sure you want to delete this pocket?')) {
      this.pocketService.delete(id).subscribe({
        next: () => this.loadPockets(),
        error: (err) => console.error('Error deleting pocket:', err)
      });
    }
  }

  cancel() {
    this.editingId = null;
    this.form.reset();
  }

  getSubmitButtonText(): string {
    return this.editingId ? 'Update Pocket' : 'Create Pocket';
  }

  getPocketProgress(pocket: Pocket): number {
    return pocket.targetBalance > 0 ? (pocket.currentBalance / pocket.targetBalance) * 100 : 0;
  }
}
