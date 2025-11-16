import React, { useState, useEffect, useRef } from 'react';
import { Article, Section } from '../types';

interface ArticleFormProps {
  article: Article | null;
  onSave: (articleData: Article | Omit<Article, 'id' | 'slug'>) => void;
  onCancel: () => void;
}

const ArticleForm: React.FC<ArticleFormProps> = ({ article, onSave, onCancel }) => {
  const getInitialFormData = () => ({
    title: '',
    summary: '',
    content: '',
    author: '',
    date: '1 min ago',
    imageUrl: '',
    section: Section.News,
    tags: '',
    isFeatured: false,
    isTopStory: false,
    isTrending: false,
    startDate: '',
    endDate: '',
  });
  
  const [formData, setFormData] = useState(getInitialFormData());
  const contentRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (article) {
      setFormData({
        title: article.title,
        summary: article.summary,
        content: article.content,
        author: article.author,
        date: article.date,
        imageUrl: article.imageUrl,
        section: article.section,
        tags: article.tags.join(', '),
        isFeatured: article.isFeatured || false,
        isTopStory: article.isTopStory || false,
        isTrending: article.isTrending || false,
        startDate: article.startDate || '',
        endDate: article.endDate || '',
      });
    } else {
        setFormData(getInitialFormData());
    }
  }, [article]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
        setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const articleData = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
    };
    if (article) {
        onSave({ ...article, ...articleData });
    } else {
        onSave(articleData);
    }
  };

  const handleInsertImage = () => {
    const url = window.prompt("Enter the image URL:");
    if (url && contentRef.current) {
      const { selectionStart, selectionEnd, value } = contentRef.current;
      const newContent = 
        value.substring(0, selectionStart) +
        `\n\n[IMG:${url}]\n\n` +
        value.substring(selectionEnd);
      
      setFormData(prev => ({...prev, content: newContent}));

      setTimeout(() => contentRef.current?.focus(), 0);
    }
  };

  const inputClass = "w-full p-2 bg-background-light dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md text-text-primary-light dark:text-text-primary-dark focus:ring-primary-light focus:border-primary-light";
  const labelClass = "block text-sm font-medium text-text-secondary-light dark:text-text-secondary-dark mb-1";

  return (
    <form onSubmit={handleSubmit} className="bg-surface-light dark:bg-surface-dark shadow-md rounded-lg p-6 space-y-6">
      <h2 className="text-2xl font-bold text-text-primary-light dark:text-text-primary-dark">{article ? 'Edit Article' : 'Create New Article'}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="title" className={labelClass}>Title</label>
          <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} className={inputClass} required />
        </div>
        <div>
          <label htmlFor="author" className={labelClass}>Author</label>
          <input type="text" name="author" id="author" value={formData.author} onChange={handleChange} className={inputClass} required />
        </div>
      </div>
      
      <div>
        <label htmlFor="summary" className={labelClass}>Summary</label>
        <textarea name="summary" id="summary" value={formData.summary} onChange={handleChange} className={inputClass} rows={3} required />
      </div>

      <div>
        <div className="flex justify-between items-center mb-1">
          <label htmlFor="content" className={labelClass}>
            Content (use \n\n for paragraphs)
          </label>
          <button type="button" onClick={handleInsertImage} className="text-sm bg-primary-light/20 text-primary-dark dark:bg-primary-dark/20 dark:text-primary-light px-3 py-1 rounded-md font-semibold hover:opacity-80 transition-opacity">
            Insert Image
          </button>
        </div>
        <textarea ref={contentRef} name="content" id="content" value={formData.content} onChange={handleChange} className={inputClass} rows={10} required />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label htmlFor="section" className={labelClass}>Section</label>
          <select name="section" id="section" value={formData.section} onChange={handleChange} className={inputClass}>
            {Object.values(Section).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="date" className={labelClass}>Publication Date</label>
          <input type="text" name="date" id="date" value={formData.date} onChange={handleChange} className={inputClass} placeholder="e.g., 4 hours ago, or Sep 15, 2023" required />
        </div>
        <div>
          <label htmlFor="imageUrl" className={labelClass}>Image URL (Main Image)</label>
          <input type="url" name="imageUrl" id="imageUrl" value={formData.imageUrl} onChange={handleChange} className={inputClass} required />
        </div>
      </div>
      
      {formData.section === Section.Events && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 border border-dashed border-gray-400 rounded-md">
            <div>
                <label htmlFor="startDate" className={labelClass}>Event Start Date</label>
                <input type="date" name="startDate" id="startDate" value={formData.startDate} onChange={handleChange} className={inputClass} />
            </div>
            <div>
                <label htmlFor="endDate" className={labelClass}>Event End Date</label>
                <input type="date" name="endDate" id="endDate" value={formData.endDate} onChange={handleChange} className={inputClass} />
            </div>
        </div>
      )}

      <div>
        <label htmlFor="tags" className={labelClass}>Tags (comma-separated)</label>
        <input type="text" name="tags" id="tags" value={formData.tags} onChange={handleChange} className={inputClass} />
      </div>

      <div className="flex items-center space-x-6">
        <label className={labelClass + " mb-0 flex items-center"}>
            <input type="checkbox" name="isFeatured" checked={formData.isFeatured} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-primary-light focus:ring-primary-light" />
            <span className="ml-2">Featured</span>
        </label>
        <label className={labelClass + " mb-0 flex items-center"}>
            <input type="checkbox" name="isTopStory" checked={formData.isTopStory} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-primary-light focus:ring-primary-light" />
            <span className="ml-2">Top Story</span>
        </label>
        <label className={labelClass + " mb-0 flex items-center"}>
            <input type="checkbox" name="isTrending" checked={formData.isTrending} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-primary-light focus:ring-primary-light" />
            <span className="ml-2">Trending</span>
        </label>
      </div>

      <div className="flex justify-end space-x-4">
        <button type="button" onClick={onCancel} className="bg-gray-200 dark:bg-gray-600 text-text-primary-light dark:text-text-primary-dark font-bold py-2 px-4 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors">
          Cancel
        </button>
        <button type="submit" className="bg-primary-light dark:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
          Save Article
        </button>
      </div>
    </form>
  );
};

export default ArticleForm;