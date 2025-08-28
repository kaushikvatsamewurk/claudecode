export type ExpenseCategory = 
  | 'Food' 
  | 'Transportation' 
  | 'Entertainment' 
  | 'Shopping' 
  | 'Bills' 
  | 'Other';

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  description: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseFormData {
  amount: string;
  category: ExpenseCategory;
  description: string;
  date: string;
}

export interface ExpenseFilters {
  startDate?: string;
  endDate?: string;
  category?: ExpenseCategory | 'All';
  searchTerm?: string;
}

export interface ExpenseStats {
  totalExpenses: number;
  monthlyExpenses: number;
  categoryBreakdown: Record<ExpenseCategory, number>;
  recentExpenses: Expense[];
  monthlyTrend: Array<{ month: string; amount: number }>;
}