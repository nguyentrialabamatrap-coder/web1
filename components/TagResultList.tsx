import React from 'react';
import { Article } from '../types';
import ArticleCard from './ArticleCard';

interface TagResultListProps {
  tag: string;
  articles: Article[];
  onSelectArticle: (article: Article) => void;
}

const TagResultList: React.FC<TagResultListProps> = ({ tag, articles, onSelectArticle }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary-light dark:text-text-primary-dark mb-8">
        Results for: <span className="text-primary-light dark:text-primary-dark">#{tag}</span>
      </h1>
      {articles.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} onSelect={onSelectArticle} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-text-secondary-light dark:text-text-secondary-dark">
            <p className="text-lg font-semibold">No articles found for this topic.</p>
        </div>
      )}
    </div>
  );
};

export default TagResultList;
