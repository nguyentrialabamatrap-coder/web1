import React from 'react';
import ThemeToggle from './ThemeToggle';
import { LogoIcon, SearchIcon } from './Icons';
import { Section } from '../types';

interface HeaderProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  activeSection: Section | null;
  onNavigate: (section: Section | null) => void;
  onSearchClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, setTheme, activeSection, onNavigate, onSearchClick }) => {
  const sections = Object.values(Section);

  return (
    <header className="bg-surface-light dark:bg-surface-dark shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => onNavigate(null)}
            aria-label="Go to homepage"
          >
            <LogoIcon className="h-8 w-8 text-primary-light dark:text-primary-dark" />
            <h1 className="ml-3 text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">
              Crypto Insight
            </h1>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <nav className="hidden md:flex items-center space-x-6">
              {sections.map((section) => (
                <button
                  key={section}
                  onClick={() => onNavigate(section)}
                  className={`text-lg font-medium transition-colors duration-200 relative pb-1 ${
                    activeSection === section
                      ? 'text-primary-light dark:text-primary-dark'
                      : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-primary-light dark:hover:text-primary-dark'
                  }`}
                >
                  {section}
                  {activeSection === section && (
                     <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-light dark:bg-primary-dark rounded-full"></span>
                  )}
                </button>
              ))}
            </nav>
             <button
                onClick={onSearchClick}
                className="p-2 rounded-full text-text-primary-light dark:text-text-primary-dark hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                aria-label="Search"
            >
                <SearchIcon className="w-5 h-5" />
            </button>
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </div>
        <nav className="md:hidden flex items-center justify-around py-2 border-t border-gray-200 dark:border-gray-700">
            {sections.map((section) => (
                <button
                  key={section}
                  onClick={() => onNavigate(section)}
                  className={`text-base font-medium transition-colors duration-200 py-1 px-3 rounded-md ${
                    activeSection === section
                      ? 'text-white bg-primary-light dark:bg-primary-dark'
                      : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {section}
                </button>
              ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;