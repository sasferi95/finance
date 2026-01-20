import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { GoalsComponent } from './goals.component';
import { GoalService } from '../../services/goal.service';
import { PocketService } from '../../services/pocket.service';
import { of } from 'rxjs';
import { Goal } from '../../models/goal.model';
import { Pocket } from '../../models/pocket.model';

describe('GoalsComponent', () => {
  let component: GoalsComponent;
  let fixture: ComponentFixture<GoalsComponent>;
  let mockGoalService: jasmine.SpyObj<GoalService>;
  let mockPocketService: jasmine.SpyObj<PocketService>;

  beforeEach(async () => {
    mockGoalService = jasmine.createSpyObj('GoalService', [
      'getAll',
      'getById',
      'getByPocketId',
      'create',
      'update',
      'delete'
    ]);
    mockPocketService = jasmine.createSpyObj('PocketService', [
      'getAll',
      'getById',
      'create',
      'update',
      'delete'
    ]);

    await TestBed.configureTestingModule({
      imports: [
        GoalsComponent,
        ReactiveFormsModule,
        HttpClientTestingModule,
        BrowserAnimationsModule
      ],
      providers: [
        { provide: GoalService, useValue: mockGoalService },
        { provide: PocketService, useValue: mockPocketService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(GoalsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load goals and pockets on init', () => {
    const mockPockets: Pocket[] = [
      {
        id: 1,
        name: 'Vacation Fund',
        description: 'Summer vacation',
        currentBalance: 2000,
        targetBalance: 5000,
        color: '#3498db',
        isActive: true,
        createdAt: '2026-01-20',
        updatedAt: '2026-01-20'
      }
    ];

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

    mockPocketService.getAll.and.returnValue(of(mockPockets));
    mockGoalService.getAll.and.returnValue(of(mockGoals));

    component.ngOnInit();

    expect(mockPocketService.getAll).toHaveBeenCalled();
    expect(mockGoalService.getAll).toHaveBeenCalled();
    expect(component.pockets.length).toBe(1);
    expect(component.goals.length).toBe(1);
  });

  it('should get pocket name by id', () => {
    component.pockets = [
      {
        id: 1,
        name: 'Vacation Fund',
        description: 'Summer vacation',
        currentBalance: 2000,
        targetBalance: 5000,
        color: '#3498db',
        isActive: true,
        createdAt: '2026-01-20',
        updatedAt: '2026-01-20'
      }
    ];

    const name = component.getPocketName(1);
    expect(name).toBe('Vacation Fund');
  });

  it('should calculate goal progress', () => {
    const goal: Goal = {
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
    };

    component.pockets = [
      {
        id: 1,
        name: 'Vacation Fund',
        description: 'Summer vacation',
        currentBalance: 2500,
        targetBalance: 5000,
        color: '#3498db',
        isActive: true,
        createdAt: '2026-01-20',
        updatedAt: '2026-01-20'
      }
    ];

    const progress = component.getGoalProgress(goal);
    expect(progress).toBe(50);
  });

  it('should check if goal is completed', () => {
    const completedGoal: Goal = {
      id: 1,
      pocketId: 1,
      description: 'Summer vacation',
      targetAmount: 5000,
      createdAt: '2026-01-20',
      targetDate: '2026-06-01',
      estimatedFulfillmentDate: '2026-04-15',
      isCompleted: true,
      completedAt: '2026-03-15',
      updatedAt: '2026-01-20'
    };

    expect(component.isGoalCompleted(completedGoal)).toBe(true);
  });

  it('should have valid form with required fields', () => {
    component.pockets = [
      {
        id: 1,
        name: 'Vacation Fund',
        description: 'Summer vacation',
        currentBalance: 2000,
        targetBalance: 5000,
        color: '#3498db',
        isActive: true,
        createdAt: '2026-01-20',
        updatedAt: '2026-01-20'
      }
    ];

    component.form.patchValue({
      pocketId: 1,
      description: 'Summer vacation',
      targetAmount: 5000,
      targetDate: '2026-06-01'
    });

    expect(component.form.valid).toBe(true);
  });
});
