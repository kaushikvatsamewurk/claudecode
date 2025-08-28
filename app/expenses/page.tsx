'use client';

import { useState } from 'react';
import { useExpenses } from '@/hooks/useExpenses';
import ExpenseList from '@/components/ExpenseList';
import ExpenseForm from '@/components/ExpenseForm';
import { Expense, ExpenseFormData } from '@/types/expense';
import { X } from 'lucide-react';

export default function ExpensesPage() {
  const { 
    expenses, 
    filters, 
    setFilters, 
    updateExpense, 
    deleteExpense, 
    loading 
  } = useExpenses();
  
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [formLoading, setFormLoading] = useState(false);

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      deleteExpense(id);
    }
  };

  const handleUpdate = async (data: ExpenseFormData) => {
    if (!editingExpense) return;
    
    setFormLoading(true);
    
    try {
      const result = updateExpense(editingExpense.id, {
        amount: Number(data.amount),
        category: data.category,
        description: data.description,
        date: data.date,
      });

      if (result.success) {
        setEditingExpense(null);
      }
    } catch (error) {
      console.error('Failed to update expense:', error);
    } finally {
      setFormLoading(false);
    }
  };

  const cancelEdit = () => {
    setEditingExpense(null);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">All Expenses</h1>
        <p className="text-gray-600 mt-1">View, search, and manage your expenses</p>
      </div>

      {editingExpense && (
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-blue-900">Edit Expense</h2>
            <button
              onClick={cancelEdit}
              className="p-1 text-blue-600 hover:text-blue-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <ExpenseForm
            onSubmit={handleUpdate}
            initialData={{
              amount: editingExpense.amount.toString(),
              category: editingExpense.category,
              description: editingExpense.description,
              date: editingExpense.date,
            }}
            isEdit={true}
            loading={formLoading}
          />
        </div>
      )}
      
      <ExpenseList
        expenses={expenses}
        filters={filters}
        onFiltersChange={setFilters}
        onEdit={handleEdit}
        onDelete={handleDelete}
        loading={loading}
      />
    </div>
  );
}