import { GraphQLClient } from "graphql-request";

export class GraphQLTestClient {
  private client: GraphQLClient;
  private endpoint: string;

  constructor(endpoint: string = "http://localhost:3000/api/graphql") {
    this.endpoint = endpoint;
    this.client = new GraphQLClient(endpoint, {
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async query<T = any>(
    query: string,
    variables?: any
  ): Promise<{ data: T; size: number; duration: number }> {
    const startTime = performance.now();

    try {
      const data = await this.client.request<T>(query, variables);
      const endTime = performance.now();
      const responseSize = JSON.stringify(data).length;

      return {
        data,
        size: responseSize,
        duration: endTime - startTime,
      };
    } catch (error) {
      const endTime = performance.now();
      throw {
        error,
        duration: endTime - startTime,
      };
    }
  }

  async mutate<T = any>(
    mutation: string,
    variables?: any
  ): Promise<{ data: T; size: number; duration: number }> {
    return this.query<T>(mutation, variables);
  }

  getEndpoint(): string {
    return this.endpoint;
  }
}
