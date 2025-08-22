
import React from 'react';

interface CategoryFilterProps {
  categories: string[];
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ categories }) => {
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3">
      {categories.map((category) => (
        <button
          key={category}
          className="px-4 py-2 bg-slate-700/60 text-slate-300 text-sm font-medium rounded-full hover:bg-slate-700 transition duration-200 cursor-not-allowed opacity-60"
          title="Category filters coming soon!"
          disabled
        >
          {category}
        </button>
      ))}
    </div>
  );
};
