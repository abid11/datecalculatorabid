import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: 'Fundamentals' | 'Business' | 'Planning' | 'Calendar Reference';
  publishedDate: string;
  updatedDate: string;
  readTime: string;
  excerpt: string;
  relatedSlugs: string[];
  calculatorMode: 'between' | 'add' | 'business' | 'countdown';
  contentHtml: string;
}

export const ALL_ARTICLES: Article[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export const ARTICLE_CATEGORIES = [
  'All',
  'Fundamentals',
  'Business',
  'Planning',
  'Calendar Reference',
] as const;

export function getArticleBySlug(slug: string): Article | undefined {
  return ALL_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(article: Article): Article[] {
  return article.relatedSlugs
    .map((slug) => ALL_ARTICLES.find((a) => a.slug === slug))
    .filter((a): a is Article => Boolean(a));
}
