import React from 'react';
import { Article } from '../types';

interface ArticleSidebarProps {
    currentArticle: Article;
    articles: Article[];
    onSelectArticle: (article: Article) => void;
    onSelectTag: (tag: string) => void;
}

const SidebarSection: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
    <section>
        <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-primary-light/30 dark:border-primary-dark/30 text-text-primary-light dark:text-text-primary-dark">
            {title}
        </h3>
        {children}
    </section>
);

const ArticleSidebar: React.FC<ArticleSidebarProps> = ({ currentArticle, articles, onSelectArticle, onSelectTag }) => {
    // --- Logic for Related Articles ---
    const relatedArticles = articles
        .filter(a => a.id !== currentArticle.id)
        .map(a => ({
            ...a,
            sharedTags: a.tags.filter(tag => currentArticle.tags.includes(tag)).length
        }))
        .filter(a => a.sharedTags > 0)
        .sort((a, b) => b.sharedTags - a.sharedTags)
        .slice(0, 3);

    // --- Logic for Trending Topics ---
    const trendingTopics = [...new Set(
        articles
            .filter(a => a.isTrending)
            .flatMap(a => a.tags)
    )].slice(0, 8);


    return (
        <div className="space-y-8">
            {/* Trending Topics Section */}
            {trendingTopics.length > 0 && (
                <SidebarSection title="Trending Topics">
                    <div className="flex flex-wrap gap-2">
                        {trendingTopics.map(tag => (
                            <button 
                                key={tag} 
                                onClick={() => onSelectTag(tag)}
                                className="bg-gray-200 dark:bg-gray-700 text-text-secondary-light dark:text-text-secondary-dark text-xs font-medium px-3 py-1.5 rounded-full cursor-pointer hover:bg-primary-light/20 hover:text-primary-dark dark:hover:bg-primary-dark/20 dark:hover:text-primary-light transition-colors">
                                #{tag}
                            </button>
                        ))}
                    </div>
                </SidebarSection>
            )}

            {/* Related Articles Section */}
            {relatedArticles.length > 0 && (
                <SidebarSection title="Related Articles">
                    <div className="space-y-4">
                        {relatedArticles.map(article => (
                            <div key={article.id} onClick={() => onSelectArticle(article)} className="cursor-pointer group block">
                                <div className="flex items-start space-x-4">
                                    <img src={article.imageUrl} alt={article.title} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                                    <div>
                                        <span className="text-xs font-semibold text-primary-light dark:text-primary-dark uppercase tracking-wider">{article.section}</span>
                                        <h4 className="text-sm font-semibold text-text-primary-light dark:text-text-primary-dark group-hover:underline leading-tight mt-1">{article.title}</h4>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </SidebarSection>
            )}

            {/* Advertisement Banner Section */}
            <SidebarSection title="Sponsor">
                <div className="bg-surface-light dark:bg-surface-dark rounded-lg p-1 text-center text-text-secondary-light dark:text-text-secondary-dark border border-gray-200 dark:border-gray-700">
                    <img src="https://images.unsplash.com/photo-1629905675833-2c1a3b5a1b44?q=80&w=300&auto=format&fit=crop" alt="advertisement" className="rounded-md mx-auto w-full" />
                    <p className="text-xs mt-2 px-2">Promote your project with us. Get in touch!</p>
                </div>
            </SidebarSection>
        </div>
    );
};

export default ArticleSidebar;