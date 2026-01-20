import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { GoalService } from './goal.service';
import { Goal, CreateGoalRequest } from '../models/goal.model';

describe('GoalService', () => {
  let service: GoalService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:5000/api/goals';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [GoalService]
    });
    service = TestBed.inject(GoalService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all goals', () => {
    const mockGoals: Goal[] = [
      {
        id: 1,
        pocketId: 1,
        description: 'Summer vacation',
        targetAmount: 5000,
        createdAt: '2026-01-20',
        targetDate: '2026-06-01',
        estimatedFulfillmentDate: '2026-04-15',
        isCompleted: false,
        completedAt: null,
        updatedAt: '2026-01-20'
      }
    ];

    service.getAll().subscribe((goals) => {
      expect(goals.length).toBe(1);
      expect(goals[0].description).toBe('Summer vacation');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockGoals);
  });

  it('should fetch goals by pocket id', () => {
    const mockGoals: Goal[] = [
      {
        id: 1,
        pocketId: 1,
        description: 'Summer vacation',
        targetAmount: 5000,
        createdAt: '2026-01-20',
        targetDate: '2026-06-01',
        estimatedFulfillmentDate: '2026-04-15',
        isCompleted: false,
        completedAt: null,
        updatedAt: '2026-01-20'
      }
    ];

    service.getByPocketId(1).subscribe((goals) => {
      expect(goals[0].pocketId).toBe(1);
    });

    const req = httpMock.expectOne(`${apiUrl}/pocket/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockGoals);
  });

  it('should create a goal', () => {
    const newGoal: CreateGoalRequest = {
      pocketId: 1,
      description: 'Summer vacation',
      targetAmount: 5000,
      targetDate: '2026-06-01'
    };

    service.create(newGoal).subscribe((goal) => {
      expect(goal.id).toBe(1);
      expect(goal.description).toBe('Summer vacation');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    req.flush({
      ...newGoal,
      id: 1,
      createdAt: '2026-01-20',
      estimatedFulfillmentDate: '2026-04-15',
      isCompleted: false,
      completedAt: null,
      updatedAt: '2026-01-20'
    });
  });

  it('should delete a goal', () => {
    service.delete(1).subscribe(() => {
      expect(true).toBe(true);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
