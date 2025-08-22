
import React from 'react';
import { ItemCard } from './ItemCard';
import type { AdoptMeItem } from '../types';

interface ResultsDisplayProps {
  item: AdoptMeItem | null;
  isLoading: boolean;
  error: string | null;
  hasSearched: boolean;
}

const LoadingSkeleton: React.FC = () => (
  <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700 animate-pulse-fast">
    <div className="h-8 bg-slate-700 rounded w-3/4 mb-4"></div>
    <div className="h-4 bg-slate-700 rounded w-1/4 mb-6"></div>
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <div className="h-48 bg-slate-700 rounded-lg mb-4"></div>
        <div className="h-4 bg-slate-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-slate-700 rounded w-full mb-2"></div>
        <div className="h-4 bg-slate-700 rounded w-5/6"></div>
      </div>
      <div className="space-y-6">
        <div className="h-16 bg-slate-700 rounded-lg"></div>
        <div className="h-16 bg-slate-700 rounded-lg"></div>
        <div className="h-16 bg-slate-700 rounded-lg"></div>
      </div>
    </div>
  </div>
);

const InitialState: React.FC = () => (
    <div className="text-center py-10 px-6 bg-slate-800/50 rounded-2xl border border-slate-700">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        <h3 className="mt-2 text-xl font-semibold text-white">Ready to Check Values?</h3>
        <p className="mt-1 text-slate-400">Enter an item's name above to get its latest trading insights.</p>
    </div>
);

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ item, isLoading, error, hasSearched }) => {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg relative" role="alert">
        <strong className="font-bold">Error: </strong>
        <span className="block sm:inline">{error}</span>
      </div>
    );
  }
  
  if (item) {
    return <ItemCard item={item} />;
  }
  
  if (!hasSearched) {
      return <InitialState />;
  }

  return null;
};
