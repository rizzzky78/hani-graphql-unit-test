import { beforeAll, afterAll } from "bun:test";
import { GraphQLTestClient } from "./utils/graphql-client";
import { TestLogger } from "./utils/logger";
import { MarkdownReporter } from "./utils/reporter";
import type { TestMetrics, TestReport } from "./types/graphql";

declare global {
  var testClient: GraphQLTestClient;
  var testLogger: TestLogger;
  var testMetrics: TestMetrics[];
  var testReporter: MarkdownReporter;
}

beforeAll(() => {
  global.testClient = new GraphQLTestClient();
  global.testLogger = new TestLogger();
  global.testMetrics = [];
  global.testReporter = new MarkdownReporter();

  console.log("🚀 Starting GraphQL API Tests\n");
  global.testLogger.info(
    `Testing endpoint: ${global.testClient.getEndpoint()}`
  );
});

afterAll(() => {
  const summary = global.testMetrics.reduce(
    (acc, metric) => ({
      total: acc.total + 1,
      passed: acc.passed + (metric.success ? 1 : 0),
      failed: acc.failed + (metric.success ? 0 : 1),
      duration: acc.duration + metric.duration,
    }),
    { total: 0, passed: 0, failed: 0, duration: 0 }
  );

  const report: TestReport = {
    summary,
    metrics: global.testMetrics,
    timestamp: new Date().toISOString(),
  };

  global.testLogger.logSummary(
    summary.passed,
    summary.failed,
    summary.total,
    summary.duration
  );
  global.testReporter.generateReport(report);
});

export const recordMetric = (
  testName: string,
  operation: "Query" | "Mutation",
  duration: number,
  success: boolean,
  errorType?: string,
  responseSize?: number
) => {
  const metric: TestMetrics = {
    testName,
    operation,
    duration,
    success,
    errorType,
    responseSize,
  };

  global.testMetrics.push(metric);
  global.testLogger.logPerformance(testName, duration, success);
};
