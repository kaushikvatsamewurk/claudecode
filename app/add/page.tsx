'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useExpenses } from '@/hooks/useExpenses';
import ExpenseForm from '@/components/ExpenseForm';
import { ExpenseFormData } from '@/types/expense';

export default function AddExpense() {
  const [loading, setLoading] = useState(false);
  const { addExpense } = useExpenses();
  const router = useRouter();

  const handleSubmit = async (data: ExpenseFormData) => {
    setLoading(true);
    
    try {
      const result = addExpense({
        amount: Number(data.amount),
        category: data.category,
        description: data.description,
        date: data.date,
      });

      if (result.success) {
        router.push('/expenses');
      }
    } catch (error) {
      console.error('Failed to add expense:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Add New Expense</h1>
        <p className="text-gray-600 mt-1">Track your spending by adding a new expense</p>
      </div>
      
      <ExpenseForm onSubmit={handleSubmit} loading={loading} />
    </div>
  );
}