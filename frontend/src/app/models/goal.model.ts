export interface Goal {
  id: number;
  pocketId: number;
  description: string;
  targetAmount: number;
  createdAt: string;
  targetDate: string | null;
  estimatedFulfillmentDate: string | null;
  isCompleted: boolean;
  completedAt: string | null;
  updatedAt: string;
}

export interface CreateGoalRequest {
  pocketId: number;
  description: string;
  targetAmount: number;
  targetDate?: string | null;
}

export interface UpdateGoalRequest extends CreateGoalRequest {}
