
import React from 'react';
import type { AdoptMeItem } from '../types';

interface ItemCardProps {
  item: AdoptMeItem;
}

const InfoPill: React.FC<{ label: string, value: string, icon: React.ReactNode, color: string }> = ({ label, value, icon, color }) => (
    <div className="flex-1 bg-slate-700/50 p-4 rounded-lg flex items-center gap-4 border-l-4" style={{ borderColor: color }}>
        <div className="text-2xl" style={{ color }}>{icon}</div>
        <div>
            <div className="text-sm text-slate-400 uppercase tracking-wider">{label}</div>
            <div className="text-lg font-bold text-white">{value}</div>
        </div>
    </div>
);

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  return (
    <div className="bg-slate-800 p-6 sm:p-8 rounded-2xl shadow-2xl shadow-slate-950/50 border border-slate-700">
      <header className="mb-6 border-b border-slate-700 pb-4">
        <h2 className="text-3xl font-bold text-white tracking-tight">{item.itemName}</h2>
        <p className="text-sky-400 font-medium text-lg">{item.category}</p>
      </header>

      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2">
            <img 
                src={`https://picsum.photos/seed/${item.itemName}/400/300`} 
                alt={item.itemName}
                className="rounded-lg object-cover w-full h-48 md:h-full bg-slate-700"
            />
        </div>
        
        <div className="md:col-span-3 flex flex-col gap-6">
            <div>
                <h3 className="text-sm uppercase text-slate-400 font-semibold mb-2">AI Summary</h3>
                <p className="text-slate-300 bg-slate-900/50 p-4 rounded-md border border-slate-700">{item.summary}</p>
            </div>
            
            <div className="space-y-4">
                <ValueDisplay label="Elvebredd.net Value" value={item.valueElvebredd} />
                <ValueDisplay label="AdoptMeTradingValues.com Value" value={item.valueAMTV} />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <InfoPill 
                    label="Demand" 
                    value={item.demand} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
                    color="#38bdf8" // sky-400
                />
                <InfoPill 
                    label="Stability" 
                    value={item.stability} 
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
                    color="#34d399" // emerald-400
                />
            </div>
        </div>
      </div>
      
      {item.sources && item.sources.length > 0 && (
        <footer className="mt-8 border-t border-slate-700 pt-4">
          <h4 className="text-sm font-semibold text-slate-400 mb-2">Sources Found by AI:</h4>
          <ul className="flex flex-wrap gap-x-4 gap-y-2">
            {item.sources.map((source, index) => (
              <li key={index}>
                <a 
                  href={source.web.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sky-400 hover:text-sky-300 text-sm transition-colors duration-200 flex items-center gap-1"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                  {source.web.title || new URL(source.web.uri).hostname}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      )}
    </div>
  );
};


const ValueDisplay: React.FC<{label: string, value: string}> = ({ label, value }) => (
    <div className="bg-slate-700/50 p-4 rounded-lg">
        <div className="text-sm text-slate-400 uppercase tracking-wider">{label}</div>
        <div className="text-2xl font-bold text-white">{value}</div>
    </div>
);
