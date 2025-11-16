import React from 'react';
import { Article } from '../types';
import { getEventStatus } from '../utils';

interface EventCardProps {
  article: Article;
  onSelect: (article: Article) => void;
}

const statusConfig: { [key: string]: { color: string; text: string } } = {
    Upcoming: { color: 'bg-blue-500', text: 'Upcoming' },
    Ongoing: { color: 'bg-green-500', text: 'Ongoing' },
    Ended: { color: 'bg-gray-600', text: 'Ended' },
    null: { color: 'bg-primary-light', text: '' },
};

const EventCard: React.FC<EventCardProps> = ({ article, onSelect }) => {
  const { status, formattedDate } = getEventStatus(article.startDate, article.endDate);
  const config = statusConfig[status || 'null'];

  return (
    <div
      className="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group flex flex-col"
      onClick={() => onSelect(article)}
    >
      <div className="relative">
        <img className="w-full h-48 object-cover" src={article.imageUrl} alt={article.title} />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
        {status && (
            <span className={`absolute top-2 right-2 ${config.color} text-white text-xs font-bold px-2 py-1 rounded`}>
                {config.text}
            </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2 text-text-primary-light dark:text-text-primary-dark group-hover:text-primary-light dark:group-hover:text-primary-dark transition-colors duration-300">
          {article.title}
        </h3>
        <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm mb-4 flex-grow">
          {article.summary}
        </p>
        <div className="flex items-center justify-between text-xs text-text-secondary-light dark:text-text-secondary-dark mt-auto">
          <span>By {article.author}</span>
          <span className="font-medium">{formattedDate}</span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
