export interface Pocket {
  id: number;
  name: string;
  description: string;
  currentBalance: number;
  targetBalance: number;
  color: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePocketRequest {
  name: string;
  description: string;
  targetBalance: number;
  color?: string;
}

export interface UpdatePocketRequest extends CreatePocketRequest {}
