export enum Section {
  News = 'News',
  Guides = 'Guides',
  Events = 'Events',
}

export interface Article {
  id: string;
  slug: string;
  section: Section;
  title: string;
  summary: string;
  content: string;
  author: string;
  date: string;
  startDate?: string;
  endDate?: string;
  imageUrl: string;
  tags: string[];
  isFeatured?: boolean;
  isTopStory?: boolean;
  isTrending?: boolean;
}
