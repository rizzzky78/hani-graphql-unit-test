# GraphQL API Test Report

**Date:** 8/20/2025, 6:38:35 AM

## Query Resolvers

| Status | Test Case | Duration (ms) |
|:------:|:----------|--------------:|

## Mutation Resolvers

| Status | Test Case | Duration (ms) |
|:------:|:----------|--------------:|

## Validation, Edge Cases, and Errors

| Status | Test Case | Duration (ms) |
|:------:|:----------|--------------:|

## Complex and Performance Tests

| Status | Test Case | Duration (ms) |
|:------:|:----------|--------------:|
| ✅ | TEST 1: Fetch All Products | 4250.25 |
| ✅ | TEST 2: Fetch Products by Category - Herbal Products | 1684.91 |
| ✅ | TEST 2: Fetch Products by Category - Health Food & Beverages | 1525.78 |
| ✅ | TEST 2: Fetch Products by Category - Cosmetics & Home Care | 1603.25 |
| ✅ | TEST 4: Product by Slug - Valid existing slug | 556.26 |
| ✅ | TEST 6: Reviews by Product ID - Default pagination | 967.13 |
| ❌ | TEST 6: Reviews by Product ID - Custom pagination | 922.70 |
| ✅ | TEST 6: Reviews by Product ID - Large limit test | 1063.97 |
| ❌ | TEST 8: Create Product - Complete product with all fields | 590.92 |
| ❌ | TEST 8: Create Product - Minimal product without optional fields | 567.31 |
| ✅ | TEST 10: Update Product - Partial update (name and price only) | 1002.34 |
| ✅ | TEST 10: Update Product - Update stock and availability | 1740.65 |
| ✅ | TEST 10: Update Product - Update slug | 1366.44 |
| ✅ | TEST 12: Delete Product - Delete existing product without reviews | 541.44 |
| ✅ | TEST 12: Delete Product - Delete non-existent product | 826.85 |
| ❌ | TEST 14: Create Review - Complete review | 960.09 |
| ❌ | TEST 14: Create Review - Minimum rating review | 972.66 |
| ✅ | TEST 3: Invalid Category | 188.00 |
| ✅ | TEST 5: Product by Slug Edge Case - Empty slug | 155.59 |
| ✅ | TEST 5: Product by Slug Edge Case - Invalid slug format (uppercase) | 150.55 |
| ✅ | TEST 5: Product by Slug Edge Case - Invalid slug format (special chars) | 268.32 |
| ✅ | TEST 7: Reviews by Product ID Edge Case - Non-existent product ID | 560.18 |
| ✅ | TEST 7: Reviews by Product ID Edge Case - Invalid page number (too high) | 1638.23 |
| ✅ | TEST 7: Reviews by Product ID Edge Case - Invalid page number (zero) | 153.90 |
| ✅ | TEST 7: Reviews by Product ID Edge Case - Invalid limit (too large) | 154.84 |
| ✅ | TEST 9: Create Product Validation Error - Duplicate slug | 537.47 |
| ✅ | TEST 9: Create Product Validation Error - Member price higher than customer price | 144.51 |
| ✅ | TEST 9: Create Product Validation Error - Purchasable but not available | 149.40 |
| ✅ | TEST 9: Create Product Validation Error - Purchasable with zero stock | 176.64 |
| ✅ | TEST 11: Update Product Error - Non-existent product ID | 543.93 |
| ✅ | TEST 11: Update Product Error - Duplicate slug update | 531.36 |
| ✅ | TEST 13: Delete Product Error - Delete product with existing reviews | 898.59 |
| ✅ | TEST 13: Delete Product Error - Empty product ID | 138.10 |
| ✅ | TEST 15: Create Review Validation Error - Invalid product reference | 500.70 |
| ✅ | TEST 15: Create Review Validation Error - Invalid rating (too high) | 132.87 |
| ✅ | TEST 15: Create Review Validation Error - Invalid rating (too low) | 154.17 |
| ✅ | TEST 15: Create Review Validation Error - Invalid date format | 172.06 |
| ✅ | TEST 15: Create Review Validation Error - Future date | 531.39 |
| ✅ | TEST 15: Create Review Validation Error - Duplicate review (same name and date) | 896.67 |
| ✅ | TEST 16: Complex Query - Product with reviews in single query | 1142.14 |
| ✅ | TEST 16: Complex Query - Category products with pagination | 1552.85 |
| ✅ | TEST 17: Performance Test - Large result set with minimal fields | 3271.92 |
| ❌ | TEST 17: Performance Test - Heavy nested query | 161.76 |

