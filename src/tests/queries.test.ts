import { describe, test, expect, beforeAll, afterAll } from 'bun:test';
import { testManager } from '../utils/test-manager.js';
import type { ProductItem, Product, ReviewsResponse } from '../types/graphql.js';
import { 
  TEST_PRODUCTS_QUERY,
  TEST_PRODUCTS_BY_CATEGORY_QUERIES,
  TEST_PRODUCT_BY_SLUG_QUERIES,
  TEST_REVIEWS_BY_PRODUCT_QUERIES
} from '../queries/index.js';

describe('GraphQL Query Tests', () => {
  beforeAll(() => {
    testManager.logger.logTestSuite('Query Operations');
  });

  describe('Product Queries', () => {
    test('should fetch all products', async () => {
      try {
        const result = await testManager.client.query<{ products: ProductItem[] }>(TEST_PRODUCTS_QUERY);
        
        expect(result.data.products).toBeDefined();
        expect(Array.isArray(result.data.products)).toBe(true);
        
        if (result.data.products.length > 0) {
          const product = result.data.products[0];
          expect(product).toHaveProperty('id');
          expect(product).toHaveProperty('name');
          expect(product).toHaveProperty('slug');
          expect(product).toHaveProperty('category');
          expect(product).toHaveProperty('price');
          expect(product.price).toHaveProperty('customer');
          expect(product.price).toHaveProperty('member');
        }

        testManager.recordMetric('Fetch All Products', 'Query', result.duration, true, undefined, result.size);
      } catch (error: any) {
        testManager.recordMetric('Fetch All Products', 'Query', error.duration || 0, false, error.constructor.name);
        throw error;
      }
    });

    test.each(TEST_PRODUCTS_BY_CATEGORY_QUERIES)('should fetch products by category: $name', async ({ name, query }) => {
      try {
        const result = await testManager.client.query<{ productsByCategory: ProductItem[] }>(query);
        
        expect(result.data.productsByCategory).toBeDefined();
        expect(Array.isArray(result.data.productsByCategory)).toBe(true);

        testManager.recordMetric(`Products by Category: ${name}`, 'Query', result.duration, true, undefined, result.size);
      } catch (error: any) {
        testManager.recordMetric(`Products by Category: ${name}`, 'Query', error.duration || 0, false, error.constructor.name);
        throw error;
      }
    });

    test.each(TEST_PRODUCT_BY_SLUG_QUERIES)('should fetch product by slug: $name', async ({ name, query }) => {
      try {
        const result = await testManager.client.query<{ productBySlug: Product | null }>(query);
        
        // Note: This might return null if product doesn't exist, which is valid
        if (result.data.productBySlug) {
          expect(result.data.productBySlug).toHaveProperty('id');
          expect(result.data.productBySlug).toHaveProperty('slug');
          expect(result.data.productBySlug).toHaveProperty('description');
        }

        testManager.recordMetric(`Product by Slug: ${name}`, 'Query', result.duration, true, undefined, result.size);
      } catch (error: any) {
        testManager.recordMetric(`Product by Slug: ${name}`, 'Query', error.duration || 0, false, error.constructor.name);
        throw error;
      }
    });
  });

  describe('Review Queries', () => {
    test.each(TEST_REVIEWS_BY_PRODUCT_QUERIES)('should fetch reviews: $name', async ({ name, query }) => {
      try {
        const result = await testManager.client.query<{ reviewsByProductId: ReviewsResponse }>(query);
        
        expect(result.data.reviewsByProductId).toBeDefined();
        expect(result.data.reviewsByProductId).toHaveProperty('reviews');
        expect(result.data.reviewsByProductId).toHaveProperty('totalReviews');
        expect(result.data.reviewsByProductId).toHaveProperty('currentPage');
        expect(Array.isArray(result.data.reviewsByProductId.reviews)).toBe(true);

        testManager.recordMetric(`Reviews: ${name}`, 'Query', result.duration, true, undefined, result.size);
      } catch (error: any) {
        testManager.recordMetric(`Reviews: ${name}`, 'Query', error.duration || 0, false, error.constructor.name);
        throw error;
      }
    });
  });
});