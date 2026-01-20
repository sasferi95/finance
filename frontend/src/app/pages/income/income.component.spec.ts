import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { IncomeComponent } from './income.component';
import { IncomeService } from '../../services/income.service';
import { of, throwError } from 'rxjs';

describe('IncomeComponent', () => {
  let component: IncomeComponent;
  let fixture: ComponentFixture<IncomeComponent>;
  let mockIncomeService: jasmine.SpyObj<IncomeService>;

  beforeEach(async () => {
    mockIncomeService = jasmine.createSpyObj('IncomeService', [
      'getAll',
      'getById',
      'create',
      'update',
      'delete',
      'getMonthlyTotal'
    ]);

    await TestBed.configureTestingModule({
      imports: [
        IncomeComponent,
        ReactiveFormsModule,
        HttpClientTestingModule,
        BrowserAnimationsModule
      ],
      providers: [{ provide: IncomeService, useValue: mockIncomeService }]
    }).compileComponents();

    fixture = TestBed.createComponent(IncomeComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load incomes on init', () => {
    const mockIncomes = [
      {
        id: 1,
        amount: 5000,
        description: 'Salary',
        isRecurring: true,
        startDate: '2026-01-01',
        endDate: null,
        createdAt: '2026-01-20',
        updatedAt: '2026-01-20'
      }
    ];

    mockIncomeService.getAll.and.returnValue(of(mockIncomes));

    component.ngOnInit();

    expect(mockIncomeService.getAll).toHaveBeenCalled();
    expect(component.incomes.length).toBe(1);
    expect(component.incomes[0].description).toBe('Salary');
  });

  it('should handle error when loading incomes', () => {
    mockIncomeService.getAll.and.returnValue(throwError(() => new Error('API Error')));

    component.ngOnInit();

    expect(component.isLoading).toBe(false);
  });

  it('should submit form to create income', () => {
    mockIncomeService.create.and.returnValue(
      of({
        id: 1,
        amount: 5000,
        description: 'Salary',
        isRecurring: true,
        startDate: '2026-01-01',
        endDate: null,
        createdAt: '2026-01-20',
        updatedAt: '2026-01-20'
      })
    );
    mockIncomeService.getAll.and.returnValue(of([]));

    component.form.patchValue({
      amount: 5000,
      description: 'Salary',
      isRecurring: true,
      startDate: '2026-01-01',
      endDate: null
    });

    component.onSubmit();

    expect(mockIncomeService.create).toHaveBeenCalled();
  });

  it('should have valid form with required fields', () => {
    component.form.patchValue({
      amount: 5000,
      description: 'Salary',
      isRecurring: false,
      startDate: '2026-01-01'
    });

    expect(component.form.valid).toBe(true);
  });

  it('should have invalid form without amount', () => {
    component.form.patchValue({
      description: 'Salary',
      isRecurring: false,
      startDate: '2026-01-01'
    });

    expect(component.form.valid).toBe(false);
  });

  it('should delete income after confirmation', () => {
    mockIncomeService.delete.and.returnValue(of(void 0));
    mockIncomeService.getAll.and.returnValue(of([]));
    spyOn(window, 'confirm').and.returnValue(true);

    component.delete(1);

    expect(mockIncomeService.delete).toHaveBeenCalledWith(1);
  });

  it('should edit income', () => {
    const mockIncome = {
      id: 1,
      amount: 5000,
      description: 'Salary',
      isRecurring: true,
      startDate: '2026-01-01T00:00:00',
      endDate: null,
      createdAt: '2026-01-20',
      updatedAt: '2026-01-20'
    };

    component.edit(mockIncome);

    expect(component.editingId).toBe(1);
    expect(component.form.get('description')?.value).toBe('Salary');
  });

  it('should return correct submit button text', () => {
    expect(component.getSubmitButtonText()).toBe('Add Income');

    component.editingId = 1;
    expect(component.getSubmitButtonText()).toBe('Update Income');
  });
});
