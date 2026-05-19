/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: number;
  name: string;
  cat: string;
  price: number;
  stock: number;
  status: 'active' | 'draft' | 'out';
  emoji: string;
  ingredients: string;
  benefits: string;
  desc: string;
  img: string;
  weight?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  cat: string;
  time: string;
  excerpt: string;
  content: string;
  img: string;
  status: 'published' | 'draft';
  date: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  stars: number;
  text: string;
  prod: string;
}

export interface QuizQuestion {
  id: number;
  q: string;
  opts: string[];
  map: string[];
}

export interface Subscriber {
  name: string;
  email: string;
  date: string;
}

export interface Order {
  id: number;
  customer: string;
  product: string;
  total: number;
  date: string;
  status: 'قيد التنفيذ' | 'تم الشحن' | 'تم التسليم' | 'ملغي';
}

export interface SiteSettings {
  sitename: string;
  logo: string;
  year: string;
  members: string;
  blends: string;
  email: string;
  phone: string;
  address: string;
  ig: string;
  tw: string;
  snap: string;
  tt: string;
  freeship: string;
  shipfee: string;
  shipdays: string;
  refunddays: string;
  showQuiz: boolean;
  showBlog: boolean;
  showNewsletter: boolean;
  showReviews: boolean;
  showLoader: boolean;
  showMarquee: boolean;
}

export type PageName =
  | 'overview'
  | 'products'
  | 'blog'
  | 'quiz'
  | 'testimonials'
  | 'content'
  | 'newsletter'
  | 'orders'
  | 'settings';
