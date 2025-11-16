import React from 'react';
import { Article } from '../types';
import { ArrowLeftIcon } from './Icons';
import ArticleSidebar from './ArticleSidebar';

interface ArticleDetailProps {
  article: Article;
  onBack: () => void;
  allArticles: Article[];
  onSelectArticle: (article: Article) => void;
  onSelectTag: (tag: string) => void;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ article, onBack, allArticles, onSelectArticle, onSelectTag }) => {
  const renderContent = () => {
    // Normalize newlines from mock data (\\n) and textarea (\n)
    const normalizedContent = article.content.replace(/\\n/g, '\n');
    // Split content by the [IMG:...] tag, keeping the tag as a separator
    const contentParts = normalizedContent.split(/(\[IMG:.*?\])/g).filter(Boolean);

    return contentParts.map((part, index) => {
      if (part.startsWith('[IMG:') && part.endsWith(']')) {
        const url = part.substring(5, part.length - 1);
        return (
          <img
            key={`img-${index}`}
            src={url}
            alt={`Embedded content`}
            className="my-6 rounded-lg shadow-md w-full object-cover"
          />
        );
      } else {
        // This part is a block of text, split it into paragraphs
        return part.split('\n\n').map((paragraph, pIndex) => (
          paragraph.trim() && <p key={`p-${index}-${pIndex}`} className="mb-4">{paragraph.trim()}</p>
        ));
      }
    });
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <div className="max-w-7xl mx-auto">
            <button
                onClick={onBack}
                className="flex items-center mb-6 text-primary-light dark:text-primary-dark font-semibold hover:underline"
            >
                <ArrowLeftIcon className="w-5 h-5 mr-2" />
                Back to articles
            </button>
        
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                {/* Main Content */}
                <main className="w-full lg:w-3/4">
                    <article className="bg-surface-light dark:bg-surface-dark rounded-lg shadow-xl p-6 sm:p-8 lg:p-10">
                        <div className="mb-6">
                            <span className="bg-primary-light dark:bg-primary-dark text-white text-sm font-bold px-3 py-1 rounded">
                                {article.section}
                            </span>
                            <h1 className="text-3xl sm:text-4xl font-extrabold text-text-primary-light dark:text-text-primary-dark mt-4">
                                {article.title}
                            </h1>
                            <div className="mt-4 text-sm text-text-secondary-light dark:text-text-secondary-dark flex items-center space-x-4">
                                <span>By <strong>{article.author}</strong></span>
                                <span>{article.date}</span>
                            </div>
                        </div>

                        <img 
                            src={article.imageUrl} 
                            alt={article.title} 
                            className="w-full h-64 md:h-96 object-cover rounded-lg mb-8"
                        />

                        <div className="prose prose-lg dark:prose-invert max-w-none text-text-secondary-light dark:text-text-secondary-dark">
                          <p className="lead text-xl mb-6">{article.summary}</p>
                          {renderContent()}
                        </div>

                        <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6">
                            <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark mb-3">Tags</h3>
                            <div className="flex flex-wrap gap-2">
                                {article.tags.map(tag => (
                                    <span key={tag} className="bg-gray-200 dark:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark text-xs font-medium px-3 py-1 rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </article>
                </main>
                
                {/* Sidebar */}
                <aside className="w-full lg:w-1/4 lg:sticky lg:top-24 self-start">
                    <ArticleSidebar 
                        currentArticle={article}
                        articles={allArticles}
                        onSelectArticle={onSelectArticle}
                        onSelectTag={onSelectTag}
                    />
                </aside>
            </div>
        </div>
    </div>
  );
};

export default ArticleDetail;