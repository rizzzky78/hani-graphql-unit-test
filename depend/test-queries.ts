/**
 * Comprehensive GraphQL API Test Scenarios
 *
 * This file contains test cases for all GraphQL operations including:
 * - Query resolvers (products, productsByCategory, productBySlug, reviewsByProductId)
 * - Mutation resolvers (createProduct, updateProduct, deleteProduct, createReview)
 * - Edge cases, validation scenarios, and error handling
 *
 * Use with GraphQL testing tools like GraphQL Playground, Postman, or automated testing frameworks
 */

// =============================================================================
// QUERY TESTS
// =============================================================================

/**
 * TEST 1: Fetch All Products
 * Expected: Returns array of ProductItem objects
 */
const TEST_PRODUCTS_QUERY = `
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

/**
 * TEST 2: Fetch Products by Category - Valid Categories
 * Expected: Returns filtered products for each category
 */
const TEST_PRODUCTS_BY_CATEGORY_QUERIES = [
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
  {
    name: "Cosmetics & Home Care",
    query: `
      query GetCosmeticsProducts {
        productsByCategory(category: chc) {
          id
          name
          category
          image
          weight_gr
        }
      }
    `,
  },
];

/**
 * TEST 3: Invalid Category Test
 * Expected: GraphQL validation error
 */
const TEST_INVALID_CATEGORY_QUERY = `
  query GetInvalidCategory {
    productsByCategory(category: "invalid_category") {
      id
      name
    }
  }
`;

/**
 * TEST 4: Product by Slug - Valid Cases
 * Expected: Returns complete Product object with all fields
 */
const TEST_PRODUCT_BY_SLUG_QUERIES = [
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

/**
 * TEST 5: Product by Slug - Edge Cases
 * Expected: Various error responses and null returns
 */
const TEST_PRODUCT_BY_SLUG_EDGE_CASES = [
  {
    name: "Non-existent slug",
    query: `
      query GetNonExistentProduct {
        productBySlug(slug: "non-existent-product") {
          id
          name
        }
      }
    `,
    expected: "null",
  },
  {
    name: "Empty slug",
    query: `
      query GetEmptySlug {
        productBySlug(slug: "") {
          id
          name
        }
      }
    `,
    expected: "ValidationError: Product slug is required",
  },
  {
    name: "Invalid slug format (uppercase)",
    query: `
      query GetInvalidSlugFormat {
        productBySlug(slug: "INVALID-SLUG") {
          id
          name
        }
      }
    `,
    expected: "ValidationError: Invalid slug format",
  },
  {
    name: "Invalid slug format (special chars)",
    query: `
      query GetInvalidSlugSpecialChars {
        productBySlug(slug: "invalid_slug@123") {
          id
          name
        }
      }
    `,
    expected: "ValidationError: Invalid slug format",
  },
];

/**
 * TEST 6: Reviews by Product ID - Valid Cases
 * Expected: Returns ReviewsResponse with proper pagination
 */
const TEST_REVIEWS_BY_PRODUCT_QUERIES = [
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
  {
    name: "Custom pagination",
    query: `
      query GetReviewsCustomPagination {
        reviewsByProductId(productId: "3d6b75ef06", page: 2, limit: 5) {
          reviews {
            id
            name
            rating
            title
          }
          totalReviews
          totalPages
          currentPage
          averageRating
        }
      }
    `,
  },
  {
    name: "Large limit test",
    query: `
      query GetReviewsLargeLimit {
        reviewsByProductId(productId: "3d6b75ef06", page: 1, limit: 100) {
          reviews {
            id
            rating
          }
          totalReviews
          totalPages
          currentPage
        }
      }
    `,
  },
];

/**
 * TEST 7: Reviews by Product ID - Edge Cases
 * Expected: Various error responses
 */
const TEST_REVIEWS_EDGE_CASES = [
  {
    name: "Non-existent product ID",
    query: `
      query GetReviewsNonExistent {
        reviewsByProductId(productId: "non-existent-id") {
          reviews {
            id
          }
          totalReviews
        }
      }
    `,
    expected: "NotFoundError: Product not found",
  },
  {
    name: "Invalid page number (too high)",
    query: `
      query GetReviewsInvalidPage {
        reviewsByProductId(productId: "3d6b75ef06", page: 999) {
          reviews {
            id
          }
        }
      }
    `,
    expected: "ValidationError: Page 999 does not exist",
  },
  {
    name: "Invalid page number (zero)",
    query: `
      query GetReviewsZeroPage {
        reviewsByProductId(productId: "3d6b75ef06", page: 0) {
          reviews {
            id
          }
        }
      }
    `,
    expected: "ValidationError: Page must be >= 1",
  },
  {
    name: "Invalid limit (too large)",
    query: `
      query GetReviewsLargeLimit {
        reviewsByProductId(productId: "3d6b75ef06", limit: 1000) {
          reviews {
            id
          }
        }
      }
    `,
    expected: "ValidationError: Limit must be <= 100",
  },
];

// =============================================================================
// MUTATION TESTS
// =============================================================================

/**
 * TEST 8: Create Product - Valid Cases
 * Expected: Returns created Product object
 */
const TEST_CREATE_PRODUCT_MUTATIONS = [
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
          slug: "test-herbal-product"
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
  {
    name: "Minimal product without optional fields",
    mutation: `
      mutation CreateMinimalProduct {
        createProduct(input: {
          meta: {
            isAvailable: true
            stock: 25
            isPurchasable: true
          }
          slug: "minimal-test-product"
          name: "Minimal Test Product"
          category: hfb
          sub_category: ["Basic"]
          poin: 10
          content: "Basic content"
          weight_gr: 15.0
          image: ["https://example.com/minimal.jpg"]
          description: "Basic description"
          price: {
            customer: 50000
            member: 40000
          }
        }) {
          id
          slug
          name
          meta {
            stock
            isAvailable
            isPurchasable
          }
        }
      }
    `,
  },
];

/**
 * TEST 9: Create Product - Validation Errors
 * Expected: Various validation error responses
 */
const TEST_CREATE_PRODUCT_VALIDATION_ERRORS = [
  {
    name: "Duplicate slug",
    mutation: `
      mutation CreateDuplicateSlug {
        createProduct(input: {
          meta: { isAvailable: true, stock: 10, isPurchasable: true }
          slug: "andrographis-centella"
          name: "Duplicate Slug Product"
          category: hrb
          sub_category: ["Test"]
          poin: 5
          content: "Test"
          weight_gr: 10.0
          image: ["https://example.com/test.jpg"]
          description: "Test"
          price: { customer: 10000, member: 8000 }
        }) {
          id
        }
      }
    `,
    expected: "ConflictError: Slug already exists",
  },
  {
    name: "Member price higher than customer price",
    mutation: `
      mutation CreateInvalidPricing {
        createProduct(input: {
          meta: { isAvailable: true, stock: 10, isPurchasable: true }
          slug: "invalid-pricing-test"
          name: "Invalid Pricing Test"
          category: hrb
          sub_category: ["Test"]
          poin: 5
          content: "Test"
          weight_gr: 10.0
          image: ["https://example.com/test.jpg"]
          description: "Test"
          price: { customer: 10000, member: 15000 }
        }) {
          id
        }
      }
    `,
    expected:
      "ValidationError: Member price cannot be higher than customer price",
  },
  {
    name: "Purchasable but not available",
    mutation: `
      mutation CreateInvalidAvailability {
        createProduct(input: {
          meta: { isAvailable: false, stock: 10, isPurchasable: true }
          slug: "invalid-availability-test"
          name: "Invalid Availability Test"
          category: hrb
          sub_category: ["Test"]
          poin: 5
          content: "Test"
          weight_gr: 10.0
          image: ["https://example.com/test.jpg"]
          description: "Test"
          price: { customer: 10000, member: 8000 }
        }) {
          id
        }
      }
    `,
    expected:
      "ValidationError: Product cannot be purchasable if it is not available",
  },
  {
    name: "Purchasable with zero stock",
    mutation: `
      mutation CreateZeroStockPurchasable {
        createProduct(input: {
          meta: { isAvailable: true, stock: 0, isPurchasable: true }
          slug: "zero-stock-test"
          name: "Zero Stock Test"
          category: hrb
          sub_category: ["Test"]
          poin: 5
          content: "Test"
          weight_gr: 10.0
          image: ["https://example.com/test.jpg"]
          description: "Test"
          price: { customer: 10000, member: 8000 }
        }) {
          id
        }
      }
    `,
    expected:
      "ValidationError: Product cannot be purchasable with zero or negative stock",
  },
];

/**
 * TEST 10: Update Product - Valid Cases
 * Expected: Returns updated Product object
 */
const TEST_UPDATE_PRODUCT_MUTATIONS = [
  {
    name: "Partial update (name and price only)",
    mutation: `
      mutation UpdateProductPartial {
        updateProduct(
          id: "3d6b75ef06"
          input: {
            name: "Updated Andrographis Centella"
            price: {
              customer: 90000
              member: 70000
            }
          }
        ) {
          id
          name
          price {
            customer
            member
          }
        }
      }
    `,
  },
  {
    name: "Update stock and availability",
    mutation: `
      mutation UpdateProductStock {
        updateProduct(
          id: "3d6b75ef06"
          input: {
            meta: {
              isAvailable: true
              stock: 75
              isPurchasable: true
            }
          }
        ) {
          id
          meta {
            stock
            isAvailable
            isPurchasable
          }
        }
      }
    `,
  },
  {
    name: "Update slug",
    mutation: `
      mutation UpdateProductSlug {
        updateProduct(
          id: "3d6b75ef06"
          input: {
            slug: "andrographis-centella-updated"
          }
        ) {
          id
          slug
        }
      }
    `,
  },
];

/**
 * TEST 11: Update Product - Error Cases
 * Expected: Various error responses
 */
const TEST_UPDATE_PRODUCT_ERRORS = [
  {
    name: "Non-existent product ID",
    mutation: `
      mutation UpdateNonExistentProduct {
        updateProduct(
          id: "non-existent-id"
          input: {
            name: "Updated Name"
          }
        ) {
          id
        }
      }
    `,
    expected: "NotFoundError: Product not found",
  },
  {
    name: "Duplicate slug update",
    mutation: `
      mutation UpdateToDuplicateSlug {
        updateProduct(
          id: "some-other-id"
          input: {
            slug: "andrographis-centella"
          }
        ) {
          id
        }
      }
    `,
    expected: "ConflictError: Slug already exists",
  },
];

/**
 * TEST 12: Delete Product - Valid Cases
 * Expected: Returns boolean success indicator
 */
const TEST_DELETE_PRODUCT_MUTATIONS = [
  {
    name: "Delete existing product without reviews",
    mutation: `
      mutation DeleteProduct {
        deleteProduct(id: "product-without-reviews")
      }
    `,
  },
  {
    name: "Delete non-existent product",
    mutation: `
      mutation DeleteNonExistentProduct {
        deleteProduct(id: "non-existent-product")
      }
    `,
    expected: "false (product doesn't exist)",
  },
];

/**
 * TEST 13: Delete Product - Error Cases
 * Expected: Conflict errors
 */
const TEST_DELETE_PRODUCT_ERRORS = [
  {
    name: "Delete product with existing reviews",
    mutation: `
      mutation DeleteProductWithReviews {
        deleteProduct(id: "3d6b75ef06")
      }
    `,
    expected: "ConflictError: Cannot delete product with existing reviews",
  },
  {
    name: "Empty product ID",
    mutation: `
      mutation DeleteEmptyId {
        deleteProduct(id: "")
      }
    `,
    expected: "ValidationError: Product ID is required",
  },
];

/**
 * TEST 14: Create Review - Valid Cases
 * Expected: Returns created Review object
 */
const TEST_CREATE_REVIEW_MUTATIONS = [
  {
    name: "Complete review",
    mutation: `
      mutation CreateReview {
        createReview(input: {
          productRef: "3d6b75ef06"
          date: "8/12/2025"
          name: "John Doe"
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
  {
    name: "Minimum rating review",
    mutation: `
      mutation CreateMinRatingReview {
        createReview(input: {
          productRef: "3d6b75ef06"
          date: "8/10/2025"
          name: "Jane Smith"
          rating: 1
          job: "Teacher"
          title: "Not as expected"
          description: "The product didn't meet my expectations."
        }) {
          id
          rating
          name
        }
      }
    `,
  },
];

/**
 * TEST 15: Create Review - Validation Errors
 * Expected: Various validation error responses
 */
const TEST_CREATE_REVIEW_VALIDATION_ERRORS = [
  {
    name: "Invalid product reference",
    mutation: `
      mutation CreateReviewInvalidProduct {
        createReview(input: {
          productRef: "non-existent-product"
          date: "8/12/2025"
          name: "Test User"
          rating: 5
          job: "Tester"
          title: "Test Review"
          description: "Test description"
        }) {
          id
        }
      }
    `,
    expected: "NotFoundError: Product not found",
  },
  {
    name: "Invalid rating (too high)",
    mutation: `
      mutation CreateReviewInvalidRatingHigh {
        createReview(input: {
          productRef: "3d6b75ef06"
          date: "8/12/2025"
          name: "Test User"
          rating: 6
          job: "Tester"
          title: "Test Review"
          description: "Test description"
        }) {
          id
        }
      }
    `,
    expected: "ValidationError: Rating must be between 1 and 5",
  },
  {
    name: "Invalid rating (too low)",
    mutation: `
      mutation CreateReviewInvalidRatingLow {
        createReview(input: {
          productRef: "3d6b75ef06"
          date: "8/12/2025"
          name: "Test User"
          rating: 0
          job: "Tester"
          title: "Test Review"
          description: "Test description"
        }) {
          id
        }
      }
    `,
    expected: "ValidationError: Rating must be between 1 and 5",
  },
  {
    name: "Invalid date format",
    mutation: `
      mutation CreateReviewInvalidDate {
        createReview(input: {
          productRef: "3d6b75ef06"
          date: "2025-08-12"
          name: "Test User"
          rating: 5
          job: "Tester"
          title: "Test Review"
          description: "Test description"
        }) {
          id
        }
      }
    `,
    expected: "ValidationError: Invalid date format. Use MM/DD/YYYY",
  },
  {
    name: "Future date",
    mutation: `
      mutation CreateReviewFutureDate {
        createReview(input: {
          productRef: "3d6b75ef06"
          date: "12/31/2026"
          name: "Test User"
          rating: 5
          job: "Tester"
          title: "Test Review"
          description: "Test description"
        }) {
          id
        }
      }
    `,
    expected: "ValidationError: Review date cannot be in the future",
  },
  {
    name: "Duplicate review (same name and date)",
    mutation: `
      mutation CreateDuplicateReview {
        createReview(input: {
          productRef: "3d6b75ef06"
          date: "8/12/2025"
          name: "John Doe"
          rating: 4
          job: "Another Job"
          title: "Another Review"
          description: "Another description"
        }) {
          id
        }
      }
    `,
    expected:
      "ConflictError: A review from this user on this date already exists",
  },
];

// =============================================================================
// COMPLEX QUERY COMBINATIONS
// =============================================================================

/**
 * TEST 16: Complex Multi-Field Query
 * Expected: Efficient execution with proper field selection
 */
const TEST_COMPLEX_QUERIES = [
  {
    name: "Product with reviews in single query",
    query: `
      query GetProductWithReviews($slug: String!, $productId: String!) {
        product: productBySlug(slug: $slug) {
          id
          name
          category
          description
          price {
            customer
            member
          }
          image
        }
        reviews: reviewsByProductId(productId: $productId, limit: 5) {
          reviews {
            id
            name
            rating
            title
            date
          }
          averageRating
          totalReviews
        }
      }
    `,
    variables: {
      slug: "andrographis-centella",
      productId: "3d6b75ef06",
    },
  },
  {
    name: "Category products with pagination",
    query: `
      query GetCategoryWithPagination($category: ProductCategory!) {
        products: productsByCategory(category: $category) {
          id
          name
          slug
          price {
            member
          }
          meta {
            stock
            isPurchasable
          }
        }
      }
    `,
    variables: {
      category: "hrb",
    },
  },
];

// =============================================================================
// PERFORMANCE TESTS
// =============================================================================

/**
 * TEST 17: Performance and Load Tests
 * Use these for benchmarking and load testing
 */
const TEST_PERFORMANCE_QUERIES = [
  {
    name: "Large result set with minimal fields",
    query: `
      query GetAllProductsMinimal {
        products {
          id
          name
          slug
        }
      }
    `,
    note: "Test with large dataset to verify performance",
  },
  {
    name: "Heavy nested query",
    query: `
      query GetAllProductsComplete {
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
          description
          price {
            customer
            member
          }
        }
      }
    `,
    note: "Test performance with all fields requested",
  },
];

// =============================================================================
// TEST EXECUTION GUIDE
// =============================================================================

/**
 * HOW TO USE THESE TESTS:
 *
 * 1. GraphQL Playground / GraphiQL:
 *    - Copy queries/mutations into the editor
 *    - Add variables if required
 *    - Execute and verify responses
 *
 * 2. Postman:
 *    - Create POST requests to your GraphQL endpoint
 *    - Set Content-Type: application/json
 *    - Body format: { "query": "...", "variables": {...} }
 *
 * 3. Automated Testing (Jest + graphql-request):
 *    - Use these as test cases in your test suite
 *    - Assert on response structure and error types
 *    - Verify business logic and validation rules
 *
 * 4. Load Testing:
 *    - Use performance queries with tools like Artillery or k6
 *    - Test concurrent user scenarios
 *    - Monitor database performance under load
 *
 * EXPECTED RESULTS:
 * - Valid queries should return proper data structure
 * - Invalid inputs should return appropriate error messages
 * - Business rules should be enforced consistently
 * - Performance should be acceptable under expected load
 */

export {
  // Query tests
  TEST_PRODUCTS_QUERY,
  TEST_PRODUCTS_BY_CATEGORY_QUERIES,
  TEST_INVALID_CATEGORY_QUERY,
  TEST_PRODUCT_BY_SLUG_QUERIES,
  TEST_PRODUCT_BY_SLUG_EDGE_CASES,
  TEST_REVIEWS_BY_PRODUCT_QUERIES,
  TEST_REVIEWS_EDGE_CASES,

  // Mutation tests
  TEST_CREATE_PRODUCT_MUTATIONS,
  TEST_CREATE_PRODUCT_VALIDATION_ERRORS,
  TEST_UPDATE_PRODUCT_MUTATIONS,
  TEST_UPDATE_PRODUCT_ERRORS,
  TEST_DELETE_PRODUCT_MUTATIONS,
  TEST_DELETE_PRODUCT_ERRORS,
  TEST_CREATE_REVIEW_MUTATIONS,
  TEST_CREATE_REVIEW_VALIDATION_ERRORS,

  // Complex tests
  TEST_COMPLEX_QUERIES,
  TEST_PERFORMANCE_QUERIES,
};
