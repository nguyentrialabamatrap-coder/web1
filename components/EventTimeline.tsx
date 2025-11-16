import React from 'react';
import { Article } from '../types';
import { getEventStatus } from '../utils';
import { CalendarIcon, CheckCircleIcon, RadioTowerIcon } from './Icons';

interface EventTimelineProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
}

const statusConfig: { [key: string]: { color: string; ringColor: string; icon: React.ReactNode } } = {
    Upcoming: { color: 'bg-blue-500', ringColor: 'ring-blue-300', icon: <CalendarIcon className="w-5 h-5 text-white" /> },
    Ongoing: { color: 'bg-green-500', ringColor: 'ring-green-300', icon: <RadioTowerIcon className="w-5 h-5 text-white" /> },
    Ended: { color: 'bg-gray-600', ringColor: 'ring-gray-400', icon: <CheckCircleIcon className="w-5 h-5 text-white" /> },
    null: { color: 'bg-primary-light', ringColor: 'ring-amber-300', icon: <CalendarIcon className="w-5 h-5 text-white" /> },
};

const TimelineHeader: React.FC<{ title: string }> = ({ title }) => (
    <li className="mb-6 -mt-2">
        <div className="sticky top-16 z-10 -ml-1">
            <div className="bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm py-2">
                <h2 className="ml-12 text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{title}</h2>
            </div>
        </div>
    </li>
);

const TimelineItem: React.FC<{ article: Article; onSelect: (article: Article) => void }> = ({ article, onSelect }) => {
    const { status, formattedDate } = getEventStatus(article.startDate, article.endDate);
    const config = statusConfig[status || 'null'];
    const statusColorClass = {
        Upcoming: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
        Ongoing: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
        Ended: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
    }[status || 'Ended'];

    return (
        <li 
            className="mb-10 relative cursor-pointer group"
            onClick={() => onSelect(article)}
        >
            <span className={`absolute flex items-center justify-center w-10 h-10 ${config.color} rounded-full -start-5 top-0 ring-8 ring-background-light dark:ring-background-dark ${config.ringColor}`}>
                {config.icon}
            </span>
            <div className="ml-12 bg-surface-light dark:bg-surface-dark p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-3">
                    <span className={`text-sm font-medium me-2 px-2.5 py-0.5 rounded ${statusColorClass}`}>{status}</span>
                    <time className="text-sm font-normal leading-none text-text-secondary-light dark:text-text-secondary-dark">{formattedDate}</time>
                </div>
                <h3 className="text-xl font-bold text-text-primary-light dark:text-text-primary-dark mb-2 group-hover:text-primary-light dark:group-hover:text-primary-dark transition-colors">
                    {article.title}
                </h3>
                <p className="text-base font-normal text-text-secondary-light dark:text-text-secondary-dark">
                    {article.summary}
                </p>
            </div>
        </li>
    );
};

const EventTimeline: React.FC<EventTimelineProps> = ({ articles, onSelectArticle }) => {
    const sortedEvents = [...articles].sort((a, b) => {
        const statusA = getEventStatus(a.startDate, a.endDate).status;
        const statusB = getEventStatus(b.startDate, b.endDate).status;

        const statusPriority = {
            'Ongoing': 1,
            'Upcoming': 2,
            'Ended': 3,
        };

        const priorityA = statusPriority[statusA as keyof typeof statusPriority] || 4;
        const priorityB = statusPriority[statusB as keyof typeof statusPriority] || 4;

        if (priorityA !== priorityB) {
            return priorityA - priorityB;
        }

        const dateA = new Date(a.startDate!).getTime();
        const dateB = new Date(b.startDate!).getTime();

        if (statusA === 'Ongoing' || statusA === 'Upcoming') {
            return dateA - dateB;
        }

        return dateB - dateA;
    });

    const eventsByStatus = sortedEvents.reduce((acc, event) => {
        const status = getEventStatus(event.startDate, event.endDate).status || 'Ended';
        if (!acc[status]) {
            acc[status] = [];
        }
        acc[status].push(event);
        return acc;
    }, {} as Record<'Ongoing' | 'Upcoming' | 'Ended', Article[]>);

    const statusOrder: Array<'Ongoing' | 'Upcoming' | 'Ended'> = ['Ongoing', 'Upcoming', 'Ended'];

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-4xl font-extrabold text-center mb-12 text-text-primary-light dark:text-text-primary-dark">Crypto Events Timeline</h1>
                <ol className="relative border-s-2 border-primary-light/30 dark:border-primary-dark/30 ml-7">
                    {statusOrder.map(status => (
                        eventsByStatus[status] && eventsByStatus[status].length > 0 && (
                            <React.Fragment key={status}>
                                <TimelineHeader title={`${status} Events`} />
                                {eventsByStatus[status].map(article => (
                                    <TimelineItem key={article.id} article={article} onSelect={onSelectArticle} />
                                ))}
                            </React.Fragment>
                        )
                    ))}
                </ol>
            </div>
        </div>
    );
};

export default EventTimeline;