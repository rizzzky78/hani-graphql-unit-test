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