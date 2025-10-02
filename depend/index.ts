// src/tests/api.test.ts
import { describe, test, expect, beforeAll, afterAll } from "bun:test";
import { requestWithPerformance } from "./gql-client";
import * as Reporter from "./reporter";
// Adjust this import path to where your test scenario file is located
import * as Scenarios from "./test-queries";
import pc from "picocolors";

// Initialize the reporter before all tests
beforeAll(() => {
  // This is where you could set up global test state if needed,
  // like seeding a test database.
});

// Generate reports after all tests have run
afterAll(() => {
  Reporter.logToConsole();
  Reporter.generateMarkdownReport();
});

describe("GraphQL API - Query Resolvers", () => {
  Reporter.addSuite("Query Resolvers");

  test("TEST 1: Fetch All Products", async () => {
    let result, error;
    try {
      result = await requestWithPerformance(Scenarios.TEST_PRODUCTS_QUERY);
    } catch (e) {
      error = e;
    }

    Reporter.addTestResult({
      name: "TEST 1: Fetch All Products",
      status: error ? "failed" : "passed",
      duration: error ? error.duration : result.duration,
      error: error ? JSON.stringify(error.error) : undefined,
    });

    expect(error).toBeUndefined();
    expect(result.data.products).toBeArray();
  });

  Scenarios.TEST_PRODUCTS_BY_CATEGORY_QUERIES.forEach((scenario) => {
    test(`TEST 2: Fetch Products by Category - ${scenario.name}`, async () => {
      let result, error;
      try {
        result = await requestWithPerformance(scenario.query);
      } catch (e) {
        error = e;
      }

      Reporter.addTestResult({
        name: `TEST 2: Fetch Products by Category - ${scenario.name}`,
        status: error ? "failed" : "passed",
        duration: error ? error.duration : result.duration,
        error: error ? JSON.stringify(error.error) : undefined,
      });

      expect(error).toBeUndefined();
      expect(result.data.productsByCategory).toBeArray();
    });
  });

  Scenarios.TEST_PRODUCT_BY_SLUG_QUERIES.forEach((scenario) => {
    test(`TEST 4: Product by Slug - ${scenario.name}`, async () => {
      let result, error;
      try {
        result = await requestWithPerformance(scenario.query);
      } catch (e) {
        error = e;
      }

      Reporter.addTestResult({
        name: `TEST 4: Product by Slug - ${scenario.name}`,
        status: error ? "failed" : "passed",
        duration: error ? error.duration : result.duration,
        error: error ? JSON.stringify(error.error) : undefined,
      });

      expect(error).toBeUndefined();
      expect(result.data.productBySlug).toBeObject();
    });
  });

  Scenarios.TEST_REVIEWS_BY_PRODUCT_QUERIES.forEach((scenario) => {
    test(`TEST 6: Reviews by Product ID - ${scenario.name}`, async () => {
      let result, error;
      try {
        result = await requestWithPerformance(scenario.query);
      } catch (e) {
        error = e;
      }

      Reporter.addTestResult({
        name: `TEST 6: Reviews by Product ID - ${scenario.name}`,
        status: error ? "failed" : "passed",
        duration: error ? error.duration : result.duration,
        error: error ? JSON.stringify(error.error) : undefined,
      });

      expect(error).toBeUndefined();
      expect(result.data.reviewsByProductId.reviews).toBeArray();
      expect(result.data.reviewsByProductId.totalReviews).toBeNumber();
    });
  });
});

describe("GraphQL API - Mutation Resolvers", () => {
  Reporter.addSuite("Mutation Resolvers");

  Scenarios.TEST_CREATE_PRODUCT_MUTATIONS.forEach((scenario) => {
    test(`TEST 8: Create Product - ${scenario.name}`, async () => {
      let result, error;
      try {
        result = await requestWithPerformance(scenario.mutation);
      } catch (e) {
        error = e;
      }

      Reporter.addTestResult({
        name: `TEST 8: Create Product - ${scenario.name}`,
        status: error ? "failed" : "passed",
        duration: error ? error.duration : result.duration,
        error: error ? JSON.stringify(error.error) : undefined,
      });

      expect(error).toBeUndefined();
      expect(result.data.createProduct.id).toBeString();
    });
  });

  Scenarios.TEST_UPDATE_PRODUCT_MUTATIONS.forEach((scenario) => {
    test(`TEST 10: Update Product - ${scenario.name}`, async () => {
      let result, error;
      try {
        // NOTE: This test assumes product with id "3d6b75ef06" exists.
        result = await requestWithPerformance(scenario.mutation);
      } catch (e) {
        error = e;
      }

      Reporter.addTestResult({
        name: `TEST 10: Update Product - ${scenario.name}`,
        status: error ? "failed" : "passed",
        duration: error ? error.duration : result.duration,
        error: error ? JSON.stringify(error.error) : undefined,
      });

      expect(error).toBeUndefined();
      expect(result.data.updateProduct.id).toBeString();
    });
  });

  Scenarios.TEST_DELETE_PRODUCT_MUTATIONS.forEach((scenario) => {
    test(`TEST 12: Delete Product - ${scenario.name}`, async () => {
      let result, error;
      try {
        // NOTE: This requires specific setup (e.g., a product with no reviews).
        result = await requestWithPerformance(scenario.mutation);
      } catch (e) {
        error = e;
      }

      Reporter.addTestResult({
        name: `TEST 12: Delete Product - ${scenario.name}`,
        status: error ? "failed" : "passed",
        duration: error ? error.duration : result.duration,
        error: error ? JSON.stringify(error.error) : undefined,
      });

      expect(error).toBeUndefined();
      expect(result.data.deleteProduct).toBeBoolean();
    });
  });

  Scenarios.TEST_CREATE_REVIEW_MUTATIONS.forEach((scenario) => {
    test(`TEST 14: Create Review - ${scenario.name}`, async () => {
      let result, error;
      try {
        result = await requestWithPerformance(scenario.mutation);
      } catch (e) {
        error = e;
      }

      Reporter.addTestResult({
        name: `TEST 14: Create Review - ${scenario.name}`,
        status: error ? "failed" : "passed",
        duration: error ? error.duration : result.duration,
        error: error ? JSON.stringify(error.error) : undefined,
      });

      expect(error).toBeUndefined();
      expect(result.data.createReview.id).toBeString();
    });
  });
});

describe("GraphQL API - Validation, Edge Cases, and Errors", () => {
  Reporter.addSuite("Validation, Edge Cases, and Errors");

  test(`TEST 3: Invalid Category`, async () => {
    let error;
    try {
      await requestWithPerformance(Scenarios.TEST_INVALID_CATEGORY_QUERY);
    } catch (e) {
      error = e;
    }
    Reporter.addTestResult({
      name: `TEST 3: Invalid Category`,
      status: error ? "passed" : "failed",
      duration: error.duration,
      error: "Test passed as it correctly threw an error.",
    });
    expect(error).toBeDefined();
  });

  Scenarios.TEST_PRODUCT_BY_SLUG_EDGE_CASES.forEach((scenario) => {
    test(`TEST 5: Product by Slug Edge Case - ${scenario.name}`, async () => {
      let error;
      try {
        await requestWithPerformance(scenario.query);
      } catch (e) {
        error = e;
      }
      Reporter.addTestResult({
        name: `TEST 5: Product by Slug Edge Case - ${scenario.name}`,
        status: error ? "passed" : "failed",
        duration: error.duration,
        error: `Test passed as it correctly threw an error. Expected: ${scenario.expected}`,
      });
      expect(error).toBeDefined();
    });
  });

  Scenarios.TEST_REVIEWS_EDGE_CASES.forEach((scenario) => {
    test(`TEST 7: Reviews by Product ID Edge Case - ${scenario.name}`, async () => {
      let error;
      try {
        await requestWithPerformance(scenario.query);
      } catch (e) {
        error = e;
      }
      Reporter.addTestResult({
        name: `TEST 7: Reviews by Product ID Edge Case - ${scenario.name}`,
        status: error ? "passed" : "failed",
        duration: error.duration,
        error: `Test passed as it correctly threw an error. Expected: ${scenario.expected}`,
      });
      expect(error).toBeDefined();
    });
  });

  Scenarios.TEST_CREATE_PRODUCT_VALIDATION_ERRORS.forEach((scenario) => {
    test(`TEST 9: Create Product Validation Error - ${scenario.name}`, async () => {
      let error;
      try {
        await requestWithPerformance(scenario.mutation);
      } catch (e) {
        error = e;
      }
      Reporter.addTestResult({
        name: `TEST 9: Create Product Validation Error - ${scenario.name}`,
        status: error ? "passed" : "failed",
        duration: error.duration,
        error: `Test passed as it correctly threw an error. Expected: ${scenario.expected}`,
      });
      expect(error).toBeDefined();
    });
  });

  Scenarios.TEST_UPDATE_PRODUCT_ERRORS.forEach((scenario) => {
    test(`TEST 11: Update Product Error - ${scenario.name}`, async () => {
      let error;
      try {
        await requestWithPerformance(scenario.mutation);
      } catch (e) {
        error = e;
      }
      Reporter.addTestResult({
        name: `TEST 11: Update Product Error - ${scenario.name}`,
        status: error ? "passed" : "failed",
        duration: error.duration,
        error: `Test passed as it correctly threw an error. Expected: ${scenario.expected}`,
      });
      expect(error).toBeDefined();
    });
  });

  Scenarios.TEST_DELETE_PRODUCT_ERRORS.forEach((scenario) => {
    test(`TEST 13: Delete Product Error - ${scenario.name}`, async () => {
      let error;
      try {
        await requestWithPerformance(scenario.mutation);
      } catch (e) {
        error = e;
      }
      Reporter.addTestResult({
        name: `TEST 13: Delete Product Error - ${scenario.name}`,
        status: error ? "passed" : "failed",
        duration: error.duration,
        error: `Test passed as it correctly threw an error. Expected: ${scenario.expected}`,
      });
      expect(error).toBeDefined();
    });
  });

  Scenarios.TEST_CREATE_REVIEW_VALIDATION_ERRORS.forEach((scenario) => {
    test(`TEST 15: Create Review Validation Error - ${scenario.name}`, async () => {
      let error;
      try {
        await requestWithPerformance(scenario.mutation);
      } catch (e) {
        error = e;
      }
      Reporter.addTestResult({
        name: `TEST 15: Create Review Validation Error - ${scenario.name}`,
        status: error ? "passed" : "failed",
        duration: error.duration,
        error: `Test passed as it correctly threw an error. Expected: ${scenario.expected}`,
      });
      expect(error).toBeDefined();
    });
  });
});

describe("GraphQL API - Complex and Performance Tests", () => {
  Reporter.addSuite("Complex and Performance Tests");

  Scenarios.TEST_COMPLEX_QUERIES.forEach((scenario) => {
    test(`TEST 16: Complex Query - ${scenario.name}`, async () => {
      let result, error;
      try {
        result = await requestWithPerformance(
          scenario.query,
          scenario.variables
        );
      } catch (e) {
        error = e;
      }

      Reporter.addTestResult({
        name: `TEST 16: Complex Query - ${scenario.name}`,
        status: error ? "failed" : "passed",
        duration: error ? error.duration : result.duration,
        error: error ? JSON.stringify(error.error) : undefined,
      });

      expect(error).toBeUndefined();
      expect(result.data).toBeObject();
    });
  });

  Scenarios.TEST_PERFORMANCE_QUERIES.forEach((scenario) => {
    test(`TEST 17: Performance Test - ${scenario.name}`, async () => {
      let result, error;
      try {
        result = await requestWithPerformance(scenario.query);
      } catch (e) {
        error = e;
      }

      Reporter.addTestResult({
        name: `TEST 17: Performance Test - ${scenario.name}`,
        status: error ? "failed" : "passed",
        duration: error ? error.duration : result.duration,
        error: error ? JSON.stringify(error.error) : undefined,
      });

      console.log(
        `\n   ${pc.cyan("PERF NOTE:")} ${
          scenario.name
        } took ${result.duration.toFixed(2)}ms. ${scenario.note}`
      );

      expect(error).toBeUndefined();
      expect(result.data).toBeObject();
    });
  });

  test("Concurrency Stress Test: Should handle multiple concurrent requests", async () => {
    const concurrentRequests = 20;
    const promises: ReturnType<typeof requestWithPerformance>[] = [];

    const startTime = performance.now();
    for (let i = 0; i < concurrentRequests; i++) {
      promises.push(requestWithPerformance(Scenarios.TEST_PRODUCTS_QUERY));
    }
    const results = await Promise.allSettled(promises);
    const endTime = performance.now();

    const successfulRequests = results.filter((r) => r.status === "fulfilled");
    const totalDuration = endTime - startTime;
    const avgDuration =
      successfulRequests.reduce(
        (acc, r) => acc + (r.status === "fulfilled" ? r.value.duration : 0),
        0
      ) / successfulRequests.length;

    Reporter.addTestResult({
      name: `Handled ${concurrentRequests} concurrent 'products' queries`,
      status:
        successfulRequests.length === concurrentRequests ? "passed" : "failed",
      duration: totalDuration,
      error:
        successfulRequests.length < concurrentRequests
          ? `${concurrentRequests - successfulRequests.length} requests failed.`
          : undefined,
    });

    console.log(`\n   ${pc.cyan("CONCURRENCY METRICS:")}
     - Total Time for ${concurrentRequests} requests: ${totalDuration.toFixed(
      2
    )}ms
     - Average Response Time per request: ${avgDuration.toFixed(2)}ms`);

    expect(successfulRequests.length).toBe(concurrentRequests);
  });
});
