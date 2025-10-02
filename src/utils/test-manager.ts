import { GraphQLTestClient } from "./graphql-client.js";
import { TestLogger } from "./logger.js";
import { MarkdownReporter } from "./reporter.js";
import type { TestMetrics, TestReport } from "../types/graphql.js";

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
    console.log("🚀 Starting GraphQL API Tests");
    this.logger.info(`Testing endpoint: ${this.client.getEndpoint()}`);
  }

  recordMetric(
    testName: string,
    operation: "Query" | "Mutation",
    duration: number,
    success: boolean,
    errorType?: string,
    responseSize?: number
  ): void {
    const metric: TestMetrics = {
      testName,
      operation,
      duration,
      success,
      errorType,
      responseSize,
    };

    this.metrics.push(metric);
    this.logger.logPerformance(testName, duration, success);
  }

  finalizeSuite(): void {
    const totalDuration = performance.now() - this.startTime;

    const summary = this.metrics.reduce(
      (acc, metric) => ({
        total: acc.total + 1,
        passed: acc.passed + (metric.success ? 1 : 0),
        failed: acc.failed + (metric.success ? 0 : 1),
        duration: acc.duration + metric.duration,
      }),
      { total: 0, passed: 0, failed: 0, duration: 0 }
    );

    const report: TestReport = {
      summary: { ...summary, duration: totalDuration },
      metrics: this.metrics,
      timestamp: new Date().toISOString(),
    };

    this.logger.logSummary(
      summary.passed,
      summary.failed,
      summary.total,
      totalDuration
    );
    this.reporter.generateReport(report);
  }
}

// Create singleton instance
export const testManager = new TestManager();
