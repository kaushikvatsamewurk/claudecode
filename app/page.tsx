'use client';

import { useEffect } from 'react';
import { useExpenses } from '@/hooks/useExpenses';
import Dashboard from '@/components/Dashboard';
import ExportButton from '@/components/ExportButton';
import { loadSampleData } from '@/lib/sample-data';

export default function Home() {
  const { stats, loading } = useExpenses();

  useEffect(() => {
    loadSampleData();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of your expenses</p>
        </div>
        <ExportButton />
      </div>
      
      <Dashboard stats={stats} loading={loading} />
    </div>
  );
}
