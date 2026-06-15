import React, { useState, useEffect, useRef } from 'react';
import { Search, BookOpen, ChevronRight } from 'lucide-react';
import { ALL_COURSES } from '../data';

interface SearchResult {
  courseId: number;
  courseTitle: string;
  moduleId: number;
  moduleTitle: string;
  snippet: string;
}

interface SearchBarProps {
  onSelect: (courseId: number, moduleId: number) => void;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSelect, className = '' }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    
    if (val.length >= 3) {
      const lowerQuery = val.toLowerCase();
      const found: SearchResult[] = [];
      
      // Load the offline cache to search through actual opened content as well
      let offlineCache: Record<string, string> = {};
      try {
        const saved = localStorage.getItem('school_offline_modules');
        if (saved) offlineCache = JSON.parse(saved);
      } catch {}

      ALL_COURSES.forEach(course => {
        course.modules.forEach(module => {
          let matched = false;
          let snippet = '';

          const moduleTitle = module.title.toLowerCase();
          const moduleDesc = (module.description || '').toLowerCase();
          
          const cacheKey = `${course.id}_${module.id}`;
          const offlineHtml = offlineCache[cacheKey] || '';
          
          // Naive strip HTML tags
          const offlineText = offlineHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').toLowerCase();

          if (moduleTitle.includes(lowerQuery)) {
            matched = true;
            snippet = module.description || module.title;
          } else if (moduleDesc.includes(lowerQuery)) {
            matched = true;
            snippet = module.description || '';
          } else if (offlineText.includes(lowerQuery)) {
            matched = true;
            const index = offlineText.indexOf(lowerQuery);
            const start = Math.max(0, index - 40);
            const end = Math.min(offlineText.length, index + 80);
            snippet = '...' + offlineText.substring(start, end) + '...';
          }

          if (matched) {
            // Highlight the query in the snippet (we'll do this in render, just store plain text)
            found.push({
              courseId: course.id,
              courseTitle: course.title,
              moduleId: module.id,
              moduleTitle: module.title,
              snippet: snippet
            });
          }
        });
      });

      setResults(found);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) {
      return <span>{text}</span>;
    }
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    return (
      <span>
        {parts.map((part, i) => 
          regex.test(part) ? <strong key={i} className="text-emerald-700 bg-emerald-100 px-1 rounded">{part}</strong> : <span key={i}>{part}</span>
        )}
      </span>
    );
  };

  return (
    <div className={`relative w-full z-40 ${className}`} ref={dropdownRef}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-11 pr-4 py-3 sm:py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-shadow shadow-sm font-medium"
          placeholder="Buscar conteúdo..."
          value={query}
          onChange={handleSearch}
          onClick={() => query.length >= 3 && setIsOpen(true)}
        />
      </div>

      {isOpen && query.length >= 3 && (
        <div className="absolute mt-2 w-full bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden max-h-96 overflow-y-auto">
          {results.length > 0 ? (
            <ul className="divide-y divide-slate-100">
              {results.map((result, idx) => (
                <li 
                  key={idx} 
                  className="p-4 hover:bg-slate-50 cursor-pointer transition-colors"
                  onClick={() => {
                    setIsOpen(false);
                    onSelect(result.courseId, result.moduleId);
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                        <BookOpen className="w-3 h-3" />
                        {result.courseTitle}
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-1 leading-tight">
                        {highlightText(result.moduleTitle, query)}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-500 line-clamp-2 leading-relaxed">
                        {highlightText(result.snippet, query)}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 mt-2 shrink-0" />
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-8 text-center text-slate-500">
              <span className="text-4xl mb-3 block">😕</span>
              <p className="font-semibold text-slate-700">Nenhum resultado para '{query}'.</p>
              <p className="text-sm mt-1">Tente buscar com outras palavras.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
