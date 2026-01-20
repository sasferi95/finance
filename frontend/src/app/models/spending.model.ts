export interface Spending {
  id: number;
  amount: number;
  description: string;
  category: string;
  isRecurring: boolean;
  recurrenceFrequency: string | null;
  date: string;
  endDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateSpendingRequest {
  amount: number;
  description: string;
  category: string;
  isRecurring: boolean;
  recurrenceFrequency: string | null;
  date: string;
  endDate: string | null;
}

export interface UpdateSpendingRequest extends CreateSpendingRequest {}
