import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PocketsComponent } from './pockets.component';
import { PocketService } from '../../services/pocket.service';
import { of } from 'rxjs';
import { Pocket } from '../../models/pocket.model';

describe('PocketsComponent', () => {
  let component: PocketsComponent;
  let fixture: ComponentFixture<PocketsComponent>;
  let mockPocketService: jasmine.SpyObj<PocketService>;

  beforeEach(async () => {
    mockPocketService = jasmine.createSpyObj('PocketService', [
      'getAll',
      'getById',
      'create',
      'update',
      'delete'
    ]);

    await TestBed.configureTestingModule({
      imports: [
        PocketsComponent,
        ReactiveFormsModule,
        HttpClientTestingModule,
        BrowserAnimationsModule
      ],
      providers: [{ provide: PocketService, useValue: mockPocketService }]
    }).compileComponents();

    fixture = TestBed.createComponent(PocketsComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load pockets on init', () => {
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

    mockPocketService.getAll.and.returnValue(of(mockPockets));

    component.ngOnInit();

    expect(mockPocketService.getAll).toHaveBeenCalled();
    expect(component.pockets.length).toBe(1);
  });

  it('should calculate pocket progress', () => {
    const pocket: Pocket = {
      id: 1,
      name: 'Vacation Fund',
      description: 'Summer vacation',
      currentBalance: 2500,
      targetBalance: 5000,
      color: '#3498db',
      isActive: true,
      createdAt: '2026-01-20',
      updatedAt: '2026-01-20'
    };

    const progress = component.getPocketProgress(pocket);
    expect(progress).toBe(50);
  });

  it('should handle 100% progress', () => {
    const pocket: Pocket = {
      id: 1,
      name: 'Vacation Fund',
      description: 'Summer vacation',
      currentBalance: 5000,
      targetBalance: 5000,
      color: '#3498db',
      isActive: true,
      createdAt: '2026-01-20',
      updatedAt: '2026-01-20'
    };

    const progress = component.getPocketProgress(pocket);
    expect(progress).toBe(100);
  });

  it('should submit form to create pocket', () => {
    mockPocketService.create.and.returnValue(
      of({
        id: 1,
        name: 'Vacation Fund',
        description: 'Summer vacation',
        currentBalance: 0,
        targetBalance: 5000,
        color: '#3498db',
        isActive: true,
        createdAt: '2026-01-20',
        updatedAt: '2026-01-20'
      })
    );
    mockPocketService.getAll.and.returnValue(of([]));

    component.form.patchValue({
      name: 'Vacation Fund',
      description: 'Summer vacation',
      targetBalance: 5000,
      color: '#3498db'
    });

    component.onSubmit();

    expect(mockPocketService.create).toHaveBeenCalled();
  });

  it('should have valid form with required fields', () => {
    component.form.patchValue({
      name: 'Vacation Fund',
      description: 'Summer vacation',
      targetBalance: 5000,
      color: '#3498db'
    });

    expect(component.form.valid).toBe(true);
  });
});
