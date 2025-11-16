import React, { useState } from 'react';
import { Article } from '../types';
import ArticleForm from './ArticleForm';
import { PlusIcon, PencilIcon, TrashIcon } from './Icons';

interface AdminPanelProps {
  articles: Article[];
  onAdd: (article: Omit<Article, 'id' | 'slug'>) => void;
  onUpdate: (article: Article) => void;
  onDelete: (id: string) => void;
  onExit: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ articles, onAdd, onUpdate, onDelete, onExit }) => {
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setIsCreating(false);
  };

  const handleCreate = () => {
    setEditingArticle(null);
    setIsCreating(true);
  };

  const handleCancel = () => {
    setEditingArticle(null);
    setIsCreating(false);
  };

  const handleSave = (articleData: Article | Omit<Article, 'id' | 'slug'>) => {
    if ('id' in articleData) {
      onUpdate(articleData);
    } else {
      onAdd(articleData);
    }
    handleCancel();
  };

  const isFormOpen = isCreating || editingArticle !== null;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
        <h1 className="text-4xl font-extrabold text-text-primary-light dark:text-text-primary-dark">Content Management</h1>
        <div className="flex items-center">
          <button onClick={onExit} className="mr-4 text-primary-light dark:text-primary-dark font-semibold hover:underline">
            Back to Site
          </button>
          <button
            onClick={handleCreate}
            className="bg-primary-light dark:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg flex items-center hover:opacity-90 transition-opacity"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            Create New Article
          </button>
        </div>
      </div>

      {isFormOpen ? (
        <ArticleForm 
          article={editingArticle} 
          onSave={handleSave} 
          onCancel={handleCancel} 
        />
      ) : (
        <div className="bg-surface-light dark:bg-surface-dark shadow-md rounded-lg overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                  Title
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                  Section
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                  Author
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">
                  Date
                </th>
                <th scope="col" className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {articles.map((article) => (
                <tr key={article.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-text-primary-light dark:text-text-primary-dark">{article.title}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary-light/20 text-primary-dark dark:bg-primary-dark/20 dark:text-primary-light">
                      {article.section}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary-light dark:text-text-secondary-dark">
                    {article.author}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary-light dark:text-text-secondary-dark">
                    {article.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEdit(article)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-300 mr-4">
                      <PencilIcon className="w-5 h-5" />
                    </button>
                    <button onClick={() => window.confirm('Are you sure you want to delete this article?') && onDelete(article.id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
