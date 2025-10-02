export enum ProductCategory {
  hrb = 'hrb',
  hfb = 'hfb',
  chc = 'chc'
}

export interface Price {
  customer: number;
  member: number;
}

export interface ProductMetadata {
  isAvailable: boolean;
  stock: number;
  isPurchasable: boolean;
}

export interface ProductItem {
  id: string;
  meta: ProductMetadata;
  slug: string;
  name: string;
  category: ProductCategory;
  poin: number;
  content: string;
  weight_gr: number;
  image: string[];
  price: Price;
}

export interface Product extends ProductItem {
  sub_category: string[];
  description: string;
  variant?: {
    title: string;
    items: Array<{
      slug: string;
      name: string;
    }>;
  };
}

export interface Review {
  id: string;
  productRef: string;
  date: string;
  name: string;
  rating: number;
  job: string;
  title: string;
  description: string;
}

export interface ReviewsResponse {
  reviews: Review[];
  totalReviews: number;
  totalPages: number;
  currentPage: number;
  averageRating: number;
}

export interface TestMetrics {
  testName: string;
  operation: 'Query' | 'Mutation';
  duration: number;
  success: boolean;
  errorType?: string;
  responseSize?: number;
}

export interface TestReport {
  summary: {
    total: number;
    passed: number;
    failed: number;
    duration: number;
  };
  metrics: TestMetrics[];
  timestamp: string;
}