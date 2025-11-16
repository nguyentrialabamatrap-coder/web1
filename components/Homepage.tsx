import React from 'react';
import { Article, Section } from '../types';
import ArticleCard from './ArticleCard';
import EventCard from './EventCard';
import { ChevronRightIcon } from './Icons';

interface HomepageProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onNavigate: (section: Section | null) => void;
}

const GridCard: React.FC<{
    article: Article;
    onSelect: (article: Article) => void;
    className?: string;
    titleSize?: string;
    showSummary?: boolean;
    aspectClass?: string;
}> = ({ article, onSelect, className = '', titleSize = 'text-2xl', showSummary = false, aspectClass = 'aspect-video' }) => (
    <div
        className={`relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group ${aspectClass} ${className}`}
        onClick={() => onSelect(article)}
    >
        <img className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" src={article.imageUrl} alt={article.title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent group-hover:from-black/80 transition-all duration-300"></div>
        <div className="relative p-4 sm:p-6 h-full flex flex-col justify-end text-white">
            <span className="bg-primary-light dark:bg-primary-dark text-white text-xs font-bold px-2 py-1 rounded mb-2 self-start">
                {article.section}
            </span>
            <h3 className={`font-bold leading-tight ${titleSize}`}>
                {article.title}
            </h3>
            {showSummary && <p className="text-sm text-gray-200 hidden sm:block mt-2">{article.summary}</p>}
        </div>
    </div>
);


const Homepage: React.FC<HomepageProps> = ({ articles, onSelectArticle, onNavigate }) => {
    // --- Data for new top grid ---
    const featuredArticle = articles.find(a => a.isFeatured);
    
    const otherGridArticles = articles.filter(a => a.id !== featuredArticle?.id).slice(0, 4);

    const topGridArticleIds = new Set([
        featuredArticle?.id,
        ...otherGridArticles.map(a => a.id)
    ].filter(Boolean));

    // --- Data for sections below, excluding what's already in the top grid ---
    const cryptoNews = articles.filter(a => a.section === Section.News && !topGridArticleIds.has(a.id)).slice(0, 4);
    const forBeginners = articles.filter(a => a.section === Section.Guides && !topGridArticleIds.has(a.id)).slice(0, 3);
    const upcomingEvents = articles
        .filter(a => a.section === Section.Events)
        .sort((a, b) => new Date(a.startDate!).getTime() - new Date(b.startDate!).getTime()) // sort by date ascending
        .filter(a => { // filter for upcoming or ongoing
            const today = new Date();
            today.setHours(0,0,0,0);
            const endDate = a.endDate ? new Date(a.endDate) : new Date(a.startDate!);
            endDate.setMinutes(endDate.getMinutes() + endDate.getTimezoneOffset());
            return endDate >= today;
        })
        .slice(0, 2);

    const SectionHeader: React.FC<{ title: string; section: Section }> = ({ title, section }) => (
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">{title}</h2>
            <button
                onClick={() => onNavigate(section)}
                className="flex items-center text-primary-light dark:text-primary-dark font-semibold hover:underline"
            >
                <span>View All</span>
                <ChevronRightIcon className="w-5 h-5 ml-1" />
            </button>
        </div>
    );

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            {/* --- New Top Stories Grid --- */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-16">
                {/* Featured Article Column */}
                {featuredArticle && (
                    <div className="w-full">
                        <GridCard 
                            article={featuredArticle} 
                            onSelect={onSelectArticle}
                            className="h-full"
                            aspectClass=""
                            titleSize="text-2xl sm:text-4xl"
                            showSummary={true}
                        />
                    </div>
                )}
                
                {/* Side Articles Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                    {otherGridArticles.map(article => (
                        <GridCard 
                            key={article.id}
                            article={article} 
                            onSelect={onSelectArticle}
                            titleSize="text-xl"
                        />
                    ))}
                </div>
            </div>


            {/* --- Content Sections --- */}
            <div className="space-y-16">
                {/* Cryptocurrency News Section */}
                {cryptoNews.length > 0 && (
                    <section>
                        <SectionHeader title="Cryptocurrency News" section={Section.News} />
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {cryptoNews.map((article) => (
                                <ArticleCard key={article.id} article={article} onSelect={onSelectArticle} />
                            ))}
                        </div>
                    </section>
                )}

                {/* For Beginners Section */}
                {forBeginners.length > 0 && (
                    <section>
                        <SectionHeader title="For Beginners" section={Section.Guides} />
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {forBeginners.map((article) => (
                                <ArticleCard key={article.id} article={article} onSelect={onSelectArticle} />
                            ))}
                        </div>
                    </section>
                )}

                {/* Upcoming Events Section */}
                {upcomingEvents.length > 0 && (
                    <section>
                        <SectionHeader title="Events Calendar" section={Section.Events} />
                        <div className="grid gap-8 sm:grid-cols-2">
                            {upcomingEvents.map((article) => (
                                <EventCard key={article.id} article={article} onSelect={onSelectArticle} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default Homepage;