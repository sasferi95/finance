export interface SavingsAllocation {
  id: number;
  pocketId: number;
  monthlyAmount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSavingsAllocationRequest {
  pocketId: number;
  monthlyAmount: number;
}

export interface UpdateSavingsAllocationRequest extends CreateSavingsAllocationRequest {}
