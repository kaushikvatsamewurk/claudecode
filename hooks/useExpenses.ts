import { useState, useEffect, useCallback } from 'react';
import { Expense, ExpenseFilters, ExpenseStats } from '@/types/expense';
import { ExpenseStorage } from '@/lib/storage';
import { parseISO } from 'date-fns';

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [stats, setStats] = useState<ExpenseStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<ExpenseFilters>({
    category: 'All',
    searchTerm: '',
  });

  const loadExpenses = useCallback(() => {
    setLoading(true);
    try {
      const allExpenses = ExpenseStorage.getExpenses();
      setExpenses(allExpenses);
      setStats(ExpenseStorage.getStats());
    } catch (error) {
      console.error('Failed to load expenses:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const filteredExpenses = expenses.filter(expense => {
    if (filters.category && filters.category !== 'All' && expense.category !== filters.category) {
      return false;
    }
    
    if (filters.startDate && parseISO(expense.date) < parseISO(filters.startDate)) {
      return false;
    }
    
    if (filters.endDate && parseISO(expense.date) > parseISO(filters.endDate)) {
      return false;
    }
    
    if (filters.searchTerm) {
      const search = filters.searchTerm.toLowerCase();
      return expense.description.toLowerCase().includes(search) ||
             expense.category.toLowerCase().includes(search);
    }
    
    return true;
  });

  const addExpense = useCallback((expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newExpense = ExpenseStorage.saveExpense(expense);
      loadExpenses();
      return { success: true, expense: newExpense };
    } catch (error) {
      console.error('Failed to add expense:', error);
      return { success: false, error: 'Failed to add expense' };
    }
  }, [loadExpenses]);

  const updateExpense = useCallback((id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt'>>) => {
    try {
      const updated = ExpenseStorage.updateExpense(id, updates);
      if (updated) {
        loadExpenses();
        return { success: true, expense: updated };
      }
      return { success: false, error: 'Expense not found' };
    } catch (error) {
      console.error('Failed to update expense:', error);
      return { success: false, error: 'Failed to update expense' };
    }
  }, [loadExpenses]);

  const deleteExpense = useCallback((id: string) => {
    try {
      const deleted = ExpenseStorage.deleteExpense(id);
      if (deleted) {
        loadExpenses();
        return { success: true };
      }
      return { success: false, error: 'Expense not found' };
    } catch (error) {
      console.error('Failed to delete expense:', error);
      return { success: false, error: 'Failed to delete expense' };
    }
  }, [loadExpenses]);

  return {
    expenses: filteredExpenses,
    allExpenses: expenses,
    stats,
    loading,
    filters,
    setFilters,
    addExpense,
    updateExpense,
    deleteExpense,
    refresh: loadExpenses,
  };
}