import { Expense, ExpenseStats, ExpenseCategory } from '@/types/expense';
import { startOfMonth, format, parseISO } from 'date-fns';

const STORAGE_KEY = 'expense-tracker-expenses';

export class ExpenseStorage {
  static getExpenses(): Expense[] {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  static saveExpense(expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>): Expense {
    const expenses = this.getExpenses();
    const newExpense: Expense = {
      ...expense,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    expenses.push(newExpense);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    return newExpense;
  }

  static updateExpense(id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt'>>): Expense | null {
    const expenses = this.getExpenses();
    const index = expenses.findIndex(e => e.id === id);
    if (index === -1) return null;
    
    expenses[index] = {
      ...expenses[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    return expenses[index];
  }

  static deleteExpense(id: string): boolean {
    const expenses = this.getExpenses();
    const filtered = expenses.filter(e => e.id !== id);
    if (filtered.length === expenses.length) return false;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  }

  static getExpenseById(id: string): Expense | null {
    const expenses = this.getExpenses();
    return expenses.find(e => e.id === id) || null;
  }

  static getStats(): ExpenseStats {
    const expenses = this.getExpenses();
    const now = new Date();
    const startOfThisMonth = startOfMonth(now);
    
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    
    const monthlyExpenses = expenses
      .filter(e => parseISO(e.date) >= startOfThisMonth)
      .reduce((sum, e) => sum + e.amount, 0);
    
    const categoryBreakdown = expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    }, {} as Record<ExpenseCategory, number>);
    
    const recentExpenses = [...expenses]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
    
    // Calculate monthly trend for last 6 months
    const monthlyTrend: Array<{ month: string; amount: number }> = [];
    for (let i = 5; i >= 0; i--) {
      const month = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const nextMonth = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
      const monthExpenses = expenses
        .filter(e => {
          const expenseDate = parseISO(e.date);
          return expenseDate >= month && expenseDate < nextMonth;
        })
        .reduce((sum, e) => sum + e.amount, 0);
      
      monthlyTrend.push({
        month: format(month, 'MMM'),
        amount: monthExpenses,
      });
    }
    
    return {
      totalExpenses,
      monthlyExpenses,
      categoryBreakdown,
      recentExpenses,
      monthlyTrend,
    };
  }

  static exportToCSV(): string {
    const expenses = this.getExpenses();
    const headers = ['Date', 'Amount', 'Category', 'Description'];
    const rows = expenses.map(e => [
      e.date,
      e.amount.toFixed(2),
      e.category,
      `"${e.description.replace(/"/g, '""')}"`,
    ]);
    
    const csv = [
      headers.join(','),
      ...rows.map(r => r.join(',')),
    ].join('\n');
    
    return csv;
  }
}