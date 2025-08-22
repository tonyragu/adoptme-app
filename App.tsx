
import React, { useState, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import { ResultsDisplay } from './components/ResultsDisplay';
import { fetchItemValue } from './services/geminiService';
import type { AdoptMeItem } from './types';
import { CATEGORIES } from './constants';

const App: React.FC = () => {
  const [item, setItem] = useState<AdoptMeItem | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const handleSearch = useCallback(async (searchTerm: string) => {
    if (!searchTerm) {
      setError("Please enter an item name.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setItem(null);
    setHasSearched(true);

    try {
      const result = await fetchItemValue(searchTerm);
      setItem(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. The AI might be busy or the response format was unexpected.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="inline-block bg-slate-800 p-4 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-sky-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2.5-3.5h5v-2h-5v2zm0-3h5v-2h-5v2zm0-3h5v-2h-5v2z"/>
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
            Adopt Me <span className="text-sky-400">Value Checker</span>
          </h1>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
            Get AI-powered trading insights for Roblox's Adopt Me! items, sourced from top community value lists.
          </p>
        </header>

        <main>
          <div className="bg-slate-800/50 p-6 rounded-2xl shadow-2xl shadow-slate-950/50 backdrop-blur-sm border border-slate-700">
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
            <CategoryFilter categories={CATEGORIES} />
          </div>
          
          <div className="mt-8">
            <ResultsDisplay
              item={item}
              isLoading={isLoading}
              error={error}
              hasSearched={hasSearched}
            />
          </div>
        </main>

        <footer className="text-center mt-12 text-slate-500 text-sm">
          <p>Values are AI-generated based on data from elvebredd.net and adoptmetradingvalues.com. Always double-check values before trading.</p>
          <p className="mt-1">&copy; {new Date().getFullYear()} Adopt Me Value Checker. Not affiliated with Roblox or Adopt Me!</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
