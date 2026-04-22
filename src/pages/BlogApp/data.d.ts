export type PostStatus = 'Nháp' | 'Đã đăng';

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string; // Hỗ trợ Markdown/HTML
  thumbnail: string;
  tags: string[]; // Mảng chứa tên các tag
  status: PostStatus;
  views: number;
  author: string;
  createdAt: string;
}