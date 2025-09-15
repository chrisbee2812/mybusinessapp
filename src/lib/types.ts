import type { LucideIcon } from 'lucide-react';

export type Service = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  price: string;
  icon: LucideIcon;
  imageId: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageId: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  company: string;
  imageId: string;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  author: string;
  date: string;
  summary: string;
  content: string;
  imageId: string;
};
