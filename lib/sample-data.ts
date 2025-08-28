import { ExpenseStorage } from './storage';
import { ExpenseCategory } from '@/types/expense';
import { format, subDays, subMonths } from 'date-fns';

const sampleExpenses = [
  {
    amount: 15.99,
    category: 'Food' as ExpenseCategory,
    description: 'Lunch at downtown café',
    date: format(new Date(), 'yyyy-MM-dd'),
  },
  {
    amount: 45.00,
    category: 'Transportation' as ExpenseCategory,
    description: 'Uber rides for the week',
    date: format(subDays(new Date(), 1), 'yyyy-MM-dd'),
  },
  {
    amount: 89.99,
    category: 'Entertainment' as ExpenseCategory,
    description: 'Concert tickets',
    date: format(subDays(new Date(), 3), 'yyyy-MM-dd'),
  },
  {
    amount: 129.99,
    category: 'Shopping' as ExpenseCategory,
    description: 'New running shoes',
    date: format(subDays(new Date(), 5), 'yyyy-MM-dd'),
  },
  {
    amount: 85.50,
    category: 'Bills' as ExpenseCategory,
    description: 'Internet bill',
    date: format(subDays(new Date(), 7), 'yyyy-MM-dd'),
  },
  {
    amount: 12.50,
    category: 'Food' as ExpenseCategory,
    description: 'Coffee and pastry',
    date: format(subDays(new Date(), 2), 'yyyy-MM-dd'),
  },
  {
    amount: 250.00,
    category: 'Bills' as ExpenseCategory,
    description: 'Electric bill',
    date: format(subMonths(new Date(), 1), 'yyyy-MM-dd'),
  },
  {
    amount: 35.99,
    category: 'Entertainment' as ExpenseCategory,
    description: 'Movie night with friends',
    date: format(subDays(new Date(), 10), 'yyyy-MM-dd'),
  },
  {
    amount: 22.75,
    category: 'Transportation' as ExpenseCategory,
    description: 'Gas station fill-up',
    date: format(subDays(new Date(), 4), 'yyyy-MM-dd'),
  },
  {
    amount: 67.50,
    category: 'Other' as ExpenseCategory,
    description: 'Birthday gift',
    date: format(subDays(new Date(), 6), 'yyyy-MM-dd'),
  },
];

export function loadSampleData() {
  const currentExpenses = ExpenseStorage.getExpenses();
  
  if (currentExpenses.length === 0) {
    sampleExpenses.forEach(expense => {
      ExpenseStorage.saveExpense(expense);
    });
    console.log('Sample data loaded successfully!');
  }
}