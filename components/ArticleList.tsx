import React from 'react';
import { Article, Section } from '../types';
import ArticleCard from './ArticleCard';
import EventTimeline from './EventTimeline';

interface ArticleListProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
}

const ArticleList: React.FC<ArticleListProps> = ({ articles, onSelectArticle }) => {
  if (articles.length > 0 && articles[0].section === Section.Events) {
    return <EventTimeline articles={articles} onSelectArticle={onSelectArticle} />;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} onSelect={onSelectArticle} />
        ))}
      </div>
    </div>
  );
};

export default ArticleList;
