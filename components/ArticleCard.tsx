
import React from 'react';
import { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onSelect: (article: Article) => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onSelect }) => {
  return (
    <div
      className="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group"
      onClick={() => onSelect(article)}
    >
      <div className="relative">
        <img className="w-full h-48 object-cover" src={article.imageUrl} alt={article.title} />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
        <span className="absolute top-2 right-2 bg-primary-light dark:bg-primary-dark text-white text-xs font-bold px-2 py-1 rounded">
          {article.section}
        </span>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-text-primary-light dark:text-text-primary-dark group-hover:text-primary-light dark:group-hover:text-primary-dark transition-colors duration-300">
          {article.title}
        </h3>
        <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mb-4">
          {article.summary}
        </p>
        <div className="flex items-center justify-between text-xs text-text-secondary-light dark:text-text-secondary-dark">
          <span>By {article.author}</span>
          <span>{article.date}</span>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
