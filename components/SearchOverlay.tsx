import React, { useState, useEffect, useRef } from 'react';
import { Article } from '../types';
import { SearchIcon, XIcon } from './Icons';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  onSelect: (article: Article) => void;
}

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose, articles, onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredArticles = searchTerm
    ? articles.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.summary.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  useEffect(() => {
    if (isOpen) {
      setSearchTerm(''); // Reset search term on open
      setTimeout(() => inputRef.current?.focus(), 100); // Timeout allows for transition
    }
  }, [isOpen]);

  // Handle escape key to close
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div 
        className="fixed inset-0 z-[100] bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm flex justify-center p-4 sm:p-6 lg:p-8 animate-fade-in-fast"
        onClick={onClose}
    >
      <div 
        className="bg-surface-light dark:bg-surface-dark w-full max-w-2xl h-full max-h-[80vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <SearchIcon className="w-6 h-6 text-text-secondary-light dark:text-text-secondary-dark" />
          <input
            ref={inputRef}
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search for news, guides, or events..."
            className="w-full bg-transparent text-lg text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light/70 dark:placeholder-text-secondary-dark/70 ml-4 focus:outline-none"
          />
          <button 
            onClick={onClose} 
            className="p-2 rounded-full text-text-primary-light dark:text-text-primary-dark hover:bg-gray-200 dark:hover:bg-gray-700"
            aria-label="Close search"
        >
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Search Results */}
        <div className="flex-grow overflow-y-auto">
          {searchTerm && filteredArticles.length > 0 && (
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredArticles.map((article) => (
                <li
                  key={article.id}
                  onClick={() => onSelect(article)}
                  className="p-4 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-text-primary-light dark:text-text-primary-dark">{article.title}</h4>
                    <span className="text-xs font-medium bg-primary-light/20 text-primary-dark dark:bg-primary-dark/20 dark:text-primary-light px-2 py-1 rounded-full">{article.section}</span>
                  </div>
                  <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark mt-1 line-clamp-2">
                    {article.summary}
                  </p>
                </li>
              ))}
            </ul>
          )}

          {searchTerm && filteredArticles.length === 0 && (
            <div className="text-center p-16 text-text-secondary-light dark:text-text-secondary-dark">
              <p className="text-lg font-semibold">No results found</p>
              <p className="mt-2">Try a different search term.</p>
            </div>
          )}
          
          {!searchTerm && (
             <div className="text-center p-16 text-text-secondary-light dark:text-text-secondary-dark">
                <p className="text-lg">Start typing to find articles.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;