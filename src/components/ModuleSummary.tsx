import React from 'react';

interface ModuleSummaryProps {
  summary: string[];
}

export const ModuleSummary: React.FC<ModuleSummaryProps> = ({ summary }) => {
  if (!summary || summary.length === 0) return null;

  return (
    <div className="mt-12 bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 border-l-4 border-l-blue-500 border-y border-r border-slate-200 dark:border-slate-700 shadow-sm print:border print:border-black print:bg-white print:text-black">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">📝</span>
        <h3 className="text-lg font-black font-display text-slate-900 dark:text-white uppercase">Resumo Rápido</h3>
      </div>
      <ul className="flex flex-col gap-3">
        {summary.map((point, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className="text-blue-500 dark:text-blue-400 font-bold mt-0.5">•</span>
            <span className="text-slate-700 dark:text-slate-300 font-medium leading-tight">{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
