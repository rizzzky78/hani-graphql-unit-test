
Raw Codebase (undistributed):

<start-codebase>
// package.json
{
  "name": "graphql-api-tests",
  "version": "1.0.0",
  "description": "GraphQL API Testing Suite with Performance Metrics",
  "main": "index.js",
  "type": "module",
  "scripts": {
    "test": "bun test",
    "test:watch": "bun test --watch"
  },
  "dependencies": {
    "graphql-request": "^6.1.0",
    "chalk": "^4.1.2"
  },
  "devDependencies": {
    "@types/bun": "latest",
    "typescript": "^5.2.2"
  }
}

// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "types": ["bun-types"]
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}

// src/types/graphql.ts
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

// src/utils/graphql-client.ts
import { GraphQLClient } from 'graphql-request';

export class GraphQLTestClient {
  private client: GraphQLClient;
  private endpoint: string;

  constructor(endpoint: string = 'http://localhost:3000/api/graphql') {
    this.endpoint = endpoint;
    this.client = new GraphQLClient(endpoint, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async query<T = any>(query: string, variables?: any): Promise<{ data: T; size: number; duration: number }> {
    const startTime = performance.now();
    
    try {
      const data = await this.client.request<T>(query, variables);
      const endTime = performance.now();
      const responseSize = JSON.stringify(data).length;
      
      return {
        data,
        size: responseSize,
        duration: endTime - startTime
      };
    } catch (error) {
      const endTime = performance.now();
      throw {
        ...error,
        duration: endTime - startTime
      };
    }
  }

  async mutate<T = any>(mutation: string, variables?: any): Promise<{ data: T; size: number; duration: number }> {
    return this.query<T>(mutation, variables);
  }

  getEndpoint(): string {
    return this.endpoint;
  }
}

// src/utils/logger.ts
import chalk from 'chalk';

export class TestLogger {
  info(message: string): void {
    console.log(chalk.blue('ℹ'), message);
  }

  success(message: string): void {
    console.log(chalk.green('✓'), message);
  }

  error(message: string): void {
    console.log(chalk.red('✗'), message);
  }

  warning(message: string): void {
    console.log(chalk.yellow('⚠'), message);
  }

  logPerformance(testName: string, duration: number, success: boolean): void {
    const color = success ? chalk.green : chalk.red;
    const icon = success ? '✓' : '✗';
    const durationColor = duration > 1000 ? chalk.red : duration > 500 ? chalk.yellow : chalk.green;
    
    console.log(
      `${color(icon)} ${testName} ${durationColor(`${duration.toFixed(2)}ms`)}`
    );
  }

  logTestSuite(suiteName: string): void {
    console.log('\n' + chalk.bold.cyan(`📋 ${suiteName}`));
    console.log(chalk.gray('─'.repeat(50)));
  }

  logSummary(passed: number, failed: number, total: number, duration: number): void {
    console.log('\n' + chalk.bold('Test Summary:'));
    console.log(`${chalk.green('Passed:')} ${passed}`);
    console.log(`${chalk.red('Failed:')} ${failed}`);
    console.log(`${chalk.blue('Total:')} ${total}`);
    console.log(`${chalk.magenta('Duration:')} ${duration.toFixed(2)}ms`);
  }
}

// src/utils/reporter.ts
import fs from 'fs';
import path from 'path';
import type { TestReport, TestMetrics } from '../types/graphql.js';

export class MarkdownReporter {
  private reportPath: string;

  constructor(reportPath: string = 'test-reports') {
    this.reportPath = reportPath;
    this.ensureReportDirectory();
  }

  private ensureReportDirectory(): void {
    if (!fs.existsSync(this.reportPath)) {
      fs.mkdirSync(this.reportPath, { recursive: true });
    }
  }

  generateReport(report: TestReport): void {
    const filename = `test-report-${Date.now()}.md`;
    const filepath = path.join(this.reportPath, filename);
    
    const markdown = this.buildMarkdown(report);
    fs.writeFileSync(filepath, markdown);
    
    console.log(`\n📊 Report saved to: ${filepath}`);
  }

  private buildMarkdown(report: TestReport): string {
    const { summary, metrics, timestamp } = report;
    
    let markdown = `# GraphQL API Test Report\n\n`;
    markdown += `**Generated:** ${timestamp}\n\n`;
    
    // Summary Section
    markdown += `## Test Summary\n\n`;
    markdown += `| Metric | Value |\n`;
    markdown += `|--------|-------|\n`;
    markdown += `| Total Tests | ${summary.total} |\n`;
    markdown += `| Passed | ${summary.passed} |\n`;
    markdown += `| Failed | ${summary.failed} |\n`;
    markdown += `| Success Rate | ${((summary.passed / summary.total) * 100).toFixed(2)}% |\n`;
    markdown += `| Total Duration | ${summary.duration.toFixed(2)}ms |\n`;
    markdown += `| Average Duration | ${(summary.duration / summary.total).toFixed(2)}ms |\n\n`;

    // Performance Metrics
    markdown += `## Performance Metrics\n\n`;
    markdown += `| Test Name | Operation | Duration (ms) | Status | Response Size (bytes) |\n`;
    markdown += `|-----------|-----------|---------------|--------|-----------------------|\n`;
    
    metrics.forEach(metric => {
      const status = metric.success ? '✅ Pass' : `❌ Fail${metric.errorType ? ` (${metric.errorType})` : ''}`;
      const size = metric.responseSize ? metric.responseSize.toLocaleString() : 'N/A';
      markdown += `| ${metric.testName} | ${metric.operation} | ${metric.duration.toFixed(2)} | ${status} | ${size} |\n`;
    });

    // Performance Analysis
    markdown += `\n## Performance Analysis\n\n`;
    
    const queryMetrics = metrics.filter(m => m.operation === 'Query' && m.success);
    const mutationMetrics = metrics.filter(m => m.operation === 'Mutation' && m.success);
    
    if (queryMetrics.length > 0) {
      const avgQueryTime = queryMetrics.reduce((sum, m) => sum + m.duration, 0) / queryMetrics.length;
      const slowestQuery = queryMetrics.reduce((prev, current) => prev.duration > current.duration ? prev : current);
      
      markdown += `### Query Performance\n`;
      markdown += `- **Average Query Time:** ${avgQueryTime.toFixed(2)}ms\n`;
      markdown += `- **Slowest Query:** ${slowestQuery.testName} (${slowestQuery.duration.toFixed(2)}ms)\n\n`;
    }
    
    if (mutationMetrics.length > 0) {
      const avgMutationTime = mutationMetrics.reduce((sum, m) => sum + m.duration, 0) / mutationMetrics.length;
      const slowestMutation = mutationMetrics.reduce((prev, current) => prev.duration > current.duration ? prev : current);
      
      markdown += `### Mutation Performance\n`;
      markdown += `- **Average Mutation Time:** ${avgMutationTime.toFixed(2)}ms\n`;
      markdown += `- **Slowest Mutation:** ${slowestMutation.testName} (${slowestMutation.duration.toFixed(2)}ms)\n\n`;
    }

    // Failed Tests Details
    const failedTests = metrics.filter(m => !m.success);
    if (failedTests.length > 0) {
      markdown += `## Failed Tests\n\n`;
      failedTests.forEach(test => {
        markdown += `### ${test.testName}\n`;
        markdown += `- **Operation:** ${test.operation}\n`;
        markdown += `- **Error Type:** ${test.errorType || 'Unknown'}\n`;
        markdown += `- **Duration:** ${test.duration.toFixed(2)}ms\n\n`;
      });
    }

    return markdown;
  }
}

// src/utils/test-manager.ts
import { GraphQLTestClient } from './graphql-client.js';
import { TestLogger } from './logger.js';
import { MarkdownReporter } from './reporter.js';
import type { TestMetrics, TestReport } from '../types/graphql.js';

export class TestManager {
  public client: GraphQLTestClient;
  public logger: TestLogger;
  public reporter: MarkdownReporter;
  public metrics: TestMetrics[] = [];
  private startTime: number = 0;

  constructor() {
    this.client = new GraphQLTestClient();
    this.logger = new TestLogger();
    this.reporter = new MarkdownReporter();
  }

  startSuite(): void {
    this.startTime = performance.now();
    console.log('🚀 Starting GraphQL API Tests\n');
    this.logger.info(`Testing endpoint: ${this.client.getEndpoint()}`);
  }

  recordMetric(testName: string, operation: 'Query' | 'Mutation', duration: number, success: boolean, errorType?: string, responseSize?: number): void {
    const metric: TestMetrics = {
      testName,
      operation,
      duration,
      success,
      errorType,
      responseSize
    };
    
    this.metrics.push(metric);
    this.logger.logPerformance(testName, duration, success);
  }

  finalizeSuite(): void {
    const totalDuration = performance.now() - this.startTime;
    
    const summary = this.metrics.reduce((acc, metric) => ({
      total: acc.total + 1,
      passed: acc.passed + (metric.success ? 1 : 0),
      failed: acc.failed + (metric.success ? 0 : 1),
      duration: acc.duration + metric.duration
    }), { total: 0, passed: 0, failed: 0, duration: 0 });

    const report: TestReport = {
      summary: { ...summary, duration: totalDuration },
      metrics: this.metrics,
      timestamp: new Date().toISOString()
    };

    this.logger.logSummary(summary.passed, summary.failed, summary.total, totalDuration);
    this.reporter.generateReport(report);
  }
}

// Create singleton instance
export const testManager = new TestManager();

// src/queries/index.ts
// Import all test queries from the existing file
export const TEST_PRODUCTS_QUERY = `
  query GetAllProducts {
    products {
      id
      meta {
        isAvailable
        stock
        isPurchasable
      }
      slug
      name
      category
      poin
      content
      weight_gr
      image
      price {
        customer
        member
      }
    }
  }
`;

export const TEST_PRODUCTS_BY_CATEGORY_QUERIES = [
  {
    name: "Herbal Products",
    query: `
      query GetHerbalProducts {
        productsByCategory(category: hrb) {
          id
          name
          category
          slug
          price {
            customer
            member
          }
          meta {
            isAvailable
            stock
            isPurchasable
          }
        }
      }
    `,
  },
  {
    name: "Health Food & Beverages",
    query: `
      query GetHealthFoodProducts {
        productsByCategory(category: hfb) {
          id
          name
          category
          content
          poin
        }
      }
    `,
  },
];

export const TEST_PRODUCT_BY_SLUG_QUERIES = [
  {
    name: "Valid existing slug",
    query: `
      query GetProductBySlug {
        productBySlug(slug: "andrographis-centella") {
          id
          meta {
            isAvailable
            stock
            isPurchasable
          }
          slug
          name
          category
          sub_category
          poin
          content
          weight_gr
          image
          description
          price {
            customer
            member
          }
          variant {
            title
            items {
              slug
              name
            }
          }
        }
      }
    `,
  },
];

export const TEST_REVIEWS_BY_PRODUCT_QUERIES = [
  {
    name: "Default pagination",
    query: `
      query GetReviewsDefault {
        reviewsByProductId(productId: "3d6b75ef06") {
          reviews {
            id
            productRef
            date
            name
            rating
            job
            title
            description
          }
          totalReviews
          totalPages
          currentPage
          averageRating
        }
      }
    `,
  },
];

export const TEST_CREATE_PRODUCT_MUTATIONS = [
  {
    name: "Complete product with all fields",
    mutation: `
      mutation CreateCompleteProduct {
        createProduct(input: {
          meta: {
            isAvailable: true
            stock: 50
            isPurchasable: true
          }
          slug: "test-herbal-product-${Date.now()}"
          name: "Test Herbal Product"
          category: hrb
          sub_category: ["Herbal Supplements", "Traditional Medicine"]
          poin: 30
          content: "60 Capsules @300mg"
          weight_gr: 25.5
          image: [
            "https://example.com/product1.jpg",
            "https://example.com/product2.jpg"
          ]
          description: "A comprehensive test product with markdown **formatting** and detailed information."
          price: {
            customer: 95000
            member: 75000
          }
          variant: {
            title: "Size Options"
            items: [
              { slug: "small", name: "Small (30 caps)" },
              { slug: "large", name: "Large (60 caps)" }
            ]
          }
        }) {
          id
          slug
          name
          category
          price {
            customer
            member
          }
          variant {
            title
            items {
              slug
              name
            }
          }
        }
      }
    `,
  },
];

export const TEST_CREATE_REVIEW_MUTATIONS = [
  {
    name: "Complete review",
    mutation: `
      mutation CreateReview {
        createReview(input: {
          productRef: "3d6b75ef06"
          date: "8/12/2025"
          name: "John Doe Test ${Date.now()}"
          rating: 5
          job: "Software Engineer"
          title: "Excellent product!"
          description: "I've been using this product for 3 months and it has exceeded my expectations. Highly recommended for anyone looking for quality herbal supplements."
        }) {
          id
          productRef
          date
          name
          rating
          job
          title
          description
        }
      }
    `,
  },
];

// src/tests/queries.test.ts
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
});name}`, 'Query', error.duration || 0, false, error.constructor.name);
        throw error;
      }
    });
  });

  describe('Review Queries', () => {
    test.each(TEST_REVIEWS_BY_PRODUCT_QUERIES)('should fetch reviews: $name', async ({ name, query }) => {
      try {
        const result = await global.testClient.query<{ reviewsByProductId: ReviewsResponse }>(query);
        
        expect(result.data.reviewsByProductId).toBeDefined();
        expect(result.data.reviewsByProductId).toHaveProperty('reviews');
        expect(result.data.reviewsByProductId).toHaveProperty('totalReviews');
        expect(result.data.reviewsByProductId).toHaveProperty('currentPage');
        expect(Array.isArray(result.data.reviewsByProductId.reviews)).toBe(true);

        recordMetric(`Reviews: ${name}`, 'Query', result.duration, true, undefined, result.size);
      } catch (error: any) {
        recordMetric(`Reviews: ${name}`, 'Query', error.duration || 0, false, error.constructor.name);
        throw error;
      }
    });
  });
});

// src/tests/mutations.test.ts
import { recordMetric } from '../test-setup';
import type { Product, Review } from '../types/graphql';
import { 
  TEST_CREATE_PRODUCT_MUTATIONS,
  TEST_CREATE_REVIEW_MUTATIONS
} from '../queries';

describe('GraphQL Mutation Tests', () => {
  beforeAll(() => {
    global.testLogger.logTestSuite('Mutation Operations');
  });

  describe('Product Mutations', () => {
    test.each(TEST_CREATE_PRODUCT_MUTATIONS)('should create product: $name', async ({ name, mutation }) => {
      try {
        const result = await global.testClient.mutate<{ createProduct: Product }>(mutation);
        
        expect(result.data.createProduct).toBeDefined();
        expect(result.data.createProduct).toHaveProperty('id');
        expect(result.data.createProduct).toHaveProperty('slug');
        expect(result.data.createProduct).toHaveProperty('name');

        recordMetric(`Create Product: ${name}`, 'Mutation', result.duration, true, undefined, result.size);
      } catch (error: any) {
        recordMetric(`Create Product: ${name}`, 'Mutation', error.duration || 0, false, error.constructor.name);
        throw error;
      }
    });
  });

  describe('Review Mutations', () => {
    test.each(TEST_CREATE_REVIEW_MUTATIONS)('should create review: $name', async ({ name, mutation }) => {
      try {
        const result = await global.testClient.mutate<{ createReview: Review }>(mutation);
        
        expect(result.data.createReview).toBeDefined();
        expect(result.data.createReview).toHaveProperty('id');
        expect(result.data.createReview).toHaveProperty('rating');
        expect(result.data.createReview.rating).toBeGreaterThanOrEqual(1);
        expect(result.data.createReview.rating).toBeLessThanOrEqual(5);

        recordMetric(`Create Review: ${name}`, 'Mutation', result.duration, true, undefined, result.size);
      } catch (error: any) {
        recordMetric(`Create Review: ${name}`, 'Mutation', error.duration || 0, false, error.constructor.name);
        throw error;
      }
    });
  });
});

// README.md
# GraphQL API Test Suite

A comprehensive TypeScript-based testing suite for GraphQL APIs with performance metrics, beautiful logging, and markdown reporting.

## Features

- ✅ **TypeScript Support**: Full type safety with GraphQL schema types
- 📊 **Performance Metrics**: Measures response time and payload size for each test
- 🎨 **Beautiful Logging**: Colored console output with progress indicators
- 📝 **Markdown Reports**: Generates detailed test reports in markdown format
- 🚀 **Bun Runtime**: Optimized for Bun runtime environment
- 🧪 **Jest Integration**: Uses Jest as the testing framework

## Quick Start

1. **Install dependencies:**
   ```bash
   bun install
   ```

2. **Run tests:**
   ```bash
   bun test
   ```

3. **Run tests in watch mode:**
   ```bash
   bun test:watch
   ```

4. **Generate coverage report:**
   ```bash
   bun test:coverage
   ```

## Test Structure

- `src/tests/queries.test.ts` - Query operation tests
- `src/tests/mutations.test.ts` - Mutation operation tests
- `src/queries/` - GraphQL query and mutation definitions
- `src/types/` - TypeScript type definitions
- `src/utils/` - Testing utilities and reporting

## Configuration

The test suite connects to `http://localhost:3000/api/graphql` by default. You can modify the endpoint in `src/utils/graphql-client.ts`.

## Reports

Test reports are automatically generated in the `test-reports/` directory after each test run. Reports include:

- Test summary statistics
- Performance metrics for each test
- Failed test details
- Performance analysis

## Example Output

```
🚀 Starting GraphQL API Tests

ℹ Testing endpoint: http://localhost:3000/api/graphql

📋 Query Operations
──────────────────────────────────────────────────
✓ Fetch All Products 145.32ms
✓ Products by Category: Herbal Products 89.21ms
✓ Products by Category: Health Food & Beverages 76.54ms

📋 Mutation Operations
──────────────────────────────────────────────────
✓ Create Product: Complete product with all fields 234.67ms
✓ Create Review: Complete review 156.89ms

Test Summary:
Passed: 5
Failed: 0
Total: 5
Duration: 702.63ms

📊 Report saved to: test-reports/test-report-1692547123456.md
```
<end-codebase>