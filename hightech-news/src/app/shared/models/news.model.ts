/**
 * News Data Model
 * Defines the structure for news articles across the application
 */

export interface News {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  author: string;
  publishedDate: Date;
  imageUrl: string;
  views: number;
  likes: number;
}

export interface NewsResponse {
  data: News[];
  total: number;
  page: number;
  pageSize: number;
}
