// src/utils/graphql-client.ts
import { GraphQLClient } from "graphql-request";

const API_ENDPOINT =
  process.env.API_ENDPOINT || "http://localhost:3000/api/graphql";

/**
 * A singleton instance of the GraphQLClient.
 * This ensures that we use the same client configuration across all tests.
 */
export const client = new GraphQLClient(API_ENDPOINT);

/**
 * Executes a GraphQL query or mutation and measures its performance.
 * @param query - The GraphQL query or mutation string.
 * @param variables - An object containing the variables for the query.
 * @returns A promise that resolves with the result of the operation and its duration.
 */
export async function requestWithPerformance<T>(
  query: string,
  variables?: Record<string, unknown>
): Promise<{ data: T; duration: number }> {
  const startTime = performance.now();
  try {
    const data = await client.request<T>(query, variables);
    const endTime = performance.now();
    return {
      data,
      duration: endTime - startTime,
    };
  } catch (error) {
    const endTime = performance.now();
    // Re-throw the error to be caught by the test case
    throw {
      error,
      duration: endTime - startTime,
    };
  }
}
