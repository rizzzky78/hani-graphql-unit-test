import { recordMetric } from "../../src/test-setup";
import { describe, test, expect, beforeAll, afterAll } from "bun:test";
import type { Product, Review } from "../types/graphql";
import {
  TEST_CREATE_PRODUCT_MUTATIONS,
  TEST_CREATE_REVIEW_MUTATIONS,
} from "../queries";

describe("GraphQL Mutation Tests", () => {
  beforeAll(() => {
    global.testLogger.logTestSuite("Mutation Operations");
  });

  describe("Product Mutations", () => {
    test.each(TEST_CREATE_PRODUCT_MUTATIONS)(
      "should create product: $name",
      async ({ name, mutation }) => {
        try {
          const result = await global.testClient.mutate<{
            createProduct: Product;
          }>(mutation);

          expect(result.data.createProduct).toBeDefined();
          expect(result.data.createProduct).toHaveProperty("id");
          expect(result.data.createProduct).toHaveProperty("slug");
          expect(result.data.createProduct).toHaveProperty("name");

          recordMetric(
            `Create Product: ${name}`,
            "Mutation",
            result.duration,
            true,
            undefined,
            result.size
          );
        } catch (error: any) {
          recordMetric(
            `Create Product: ${name}`,
            "Mutation",
            error.duration || 0,
            false,
            error.constructor.name
          );
          throw error;
        }
      }
    );
  });

  describe("Review Mutations", () => {
    test.each(TEST_CREATE_REVIEW_MUTATIONS)(
      "should create review: $name",
      async ({ name, mutation }) => {
        try {
          const result = await global.testClient.mutate<{
            createReview: Review;
          }>(mutation);

          expect(result.data.createReview).toBeDefined();
          expect(result.data.createReview).toHaveProperty("id");
          expect(result.data.createReview).toHaveProperty("rating");
          expect(result.data.createReview.rating).toBeGreaterThanOrEqual(1);
          expect(result.data.createReview.rating).toBeLessThanOrEqual(5);

          recordMetric(
            `Create Review: ${name}`,
            "Mutation",
            result.duration,
            true,
            undefined,
            result.size
          );
        } catch (error: any) {
          recordMetric(
            `Create Review: ${name}`,
            "Mutation",
            error.duration || 0,
            false,
            error.constructor.name
          );
          throw error;
        }
      }
    );
  });
});
