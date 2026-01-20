export interface Income {
  id: number;
  amount: number;
  description: string;
  isRecurring: boolean;
  startDate: string;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateIncomeRequest {
  amount: number;
  description: string;
  isRecurring: boolean;
  startDate: string;
  endDate: string | null;
}

export interface UpdateIncomeRequest extends CreateIncomeRequest {}
