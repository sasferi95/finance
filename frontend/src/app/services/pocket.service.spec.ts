import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PocketService } from './pocket.service';
import { Pocket, CreatePocketRequest } from '../models/pocket.model';

describe('PocketService', () => {
  let service: PocketService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:5287/api/pockets';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PocketService]
    });
    service = TestBed.inject(PocketService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all pockets', () => {
    const mockPockets: Pocket[] = [
      {
        id: 1,
        name: 'Vacation Fund',
        description: 'Save for summer vacation',
        currentBalance: 2000,
        targetBalance: 5000,
        color: '#3498db',
        isActive: true,
        createdAt: '2026-01-20',
        updatedAt: '2026-01-20'
      }
    ];

    service.getAll().subscribe((pockets) => {
      expect(pockets.length).toBe(1);
      expect(pockets[0].name).toBe('Vacation Fund');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockPockets);
  });

  it('should create a pocket', () => {
    const newPocket: CreatePocketRequest = {
      name: 'Vacation Fund',
      description: 'Save for summer vacation',
      targetBalance: 5000
    };

    service.create(newPocket).subscribe((pocket) => {
      expect(pocket.id).toBe(1);
      expect(pocket.name).toBe('Vacation Fund');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    req.flush({
      ...newPocket,
      id: 1,
      currentBalance: 0,
      color: '#3498db',
      isActive: true,
      createdAt: '2026-01-20',
      updatedAt: '2026-01-20'
    });
  });

  it('should update a pocket', () => {
    const updateRequest: CreatePocketRequest = {
      name: 'Vacation Fund Updated',
      description: 'Save for summer vacation',
      targetBalance: 6000
    };

    service.update(1, updateRequest).subscribe((pocket) => {
      expect(pocket.name).toBe('Vacation Fund Updated');
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('PUT');
    req.flush({
      ...updateRequest,
      id: 1,
      currentBalance: 2000,
      color: '#3498db',
      isActive: true,
      createdAt: '2026-01-20',
      updatedAt: '2026-01-20'
    });
  });

  it('should delete a pocket', () => {
    service.delete(1).subscribe(() => {
      expect(true).toBe(true);
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
