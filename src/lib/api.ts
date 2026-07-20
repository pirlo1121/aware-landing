const API_BASE_URL = import.meta.env.PUBLIC_API_URL;

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface ApiListResponse<T> {
  success: boolean;
  count: number;
  page?: number;
  totalPages?: number;
  hasMore?: boolean;
  data: T[];
}

export interface PostAuthor {
  _id: string;
  name: string;
  email: string;
}

export interface ParagraphBlock {
  type: 'paragraph';
  content: string;
}

export interface HeadingBlock {
  type: 'heading';
  level: 1 | 2 | 3 | 4 | 5 | 6;
  content: string;
}

export interface ImageBlock {
  type: 'image';
  imageUrl: string;
}

export interface QuoteBlock {
  type: 'quote';
  content: string;
}

export interface ListBlock {
  type: 'list';
  items: string[];
}

export type ContentBlock = ParagraphBlock | HeadingBlock | ImageBlock | QuoteBlock | ListBlock;

export interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  coverImage?: string;
  content: ContentBlock[];
  tags: string[];
  author: PostAuthor;
  status: 'draft' | 'published';
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export type PostSummary = Omit<Post, 'content'>;

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const msg = Array.isArray(body?.error) ? body.error.join(', ') : (body?.error ?? `Error ${res.status}`);
    throw new ApiError(msg, res.status);
  }
  return res.json();
}

export function getPosts(): Promise<ApiListResponse<PostSummary>> {
  return fetchApi<ApiListResponse<PostSummary>>('/posts');
}

export function getPostBySlug(slug: string): Promise<ApiResponse<Post>> {
  return fetchApi<ApiResponse<Post>>(`/posts/${slug}`);
}

export function subscribe(email: string): Promise<ApiResponse<{ email: string }>> {
  return fetchApi<ApiResponse<{ email: string }>>('/subscribers', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}
