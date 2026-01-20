import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { IncomeService } from './income.service';
import { Income, CreateIncomeRequest } from '../models/income.model';

describe('IncomeService', () => {
  let service: IncomeService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:5000/api/incomes';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [IncomeService]
    });
    service = TestBed.inject(IncomeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all incomes', () => {
    const mockIncomes: Income[] = [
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

    service.getAll().subscribe((incomes) => {
      expect(incomes.length).toBe(1);
      expect(incomes[0].description).toBe('Salary');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockIncomes);
  });

  it('should fetch income by id', () => {
    const mockIncome: Income = {
      id: 1,
      amount: 5000,
      description: 'Salary',
      isRecurring: true,
      startDate: '2026-01-01',
      endDate: null,
      createdAt: '2026-01-20',
      updatedAt: '2026-01-20'
    };

    service.getById(1).subscribe((income) => {
      expect(income.id).toBe(1);
      expect(income.description).toBe('Salary');
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockIncome);
  });

  it('should create an income', () => {
    const newIncome: CreateIncomeRequest = {
      amount: 5000,
      description: 'Salary',
      isRecurring: true,
      startDate: '2026-01-01',
      endDate: null
    };

    service.create(newIncome).subscribe((income) => {
      expect(income.id).toBe(1);
      expect(income.description).toBe('Salary');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    req.flush({ ...newIncome, id: 1, createdAt: '2026-01-20', updatedAt: '2026-01-20' });
  });

  it('should delete an income', () => {
    service.delete(1).subscribe(() => {
      expect(true).toBe(true);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('should calculate monthly total', () => {
    const mockTotal = { monthlyRecurring: 5000, oneTime: 500, total: 5500 };

    service.getMonthlyTotal().subscribe((total) => {
      expect(total.total).toBe(5500);
      expect(total.monthlyRecurring).toBe(5000);
    });

    const req = httpMock.expectOne(`${apiUrl}/monthly-total/calculate`);
    expect(req.request.method).toBe('GET');
    req.flush(mockTotal);
  });
});
