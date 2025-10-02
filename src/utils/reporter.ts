import fs from "fs";
import path from "path";
import type { TestReport, TestMetrics } from "../types/graphql.js";

export class MarkdownReporter {
  private reportPath: string;

  constructor(reportPath: string = "test-reports") {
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

    console.log(`
📊 Report saved to: ${filepath}`);
  }

  private buildMarkdown(report: TestReport): string {
    const { summary, metrics, timestamp } = report;

    let markdown = `# GraphQL API Test Report

`;
    markdown += `**Generated:** ${timestamp}

`;

    // Summary Section
    markdown += `## Test Summary

`;
    markdown += `| Metric | Value |
`;
    markdown += `|--------|-------|
`;
    markdown += `| Total Tests | ${summary.total} |
`;
    markdown += `| Passed | ${summary.passed} |
`;
    markdown += `| Failed | ${summary.failed} |
`;
    markdown += `| Success Rate | ${(
      (summary.passed / summary.total) *
      100
    ).toFixed(2)}% |
`;
    markdown += `| Total Duration | ${summary.duration.toFixed(2)}ms |
`;
    markdown += `| Average Duration | ${(
      summary.duration / summary.total
    ).toFixed(2)}ms |

`;

    // Performance Metrics
    markdown += `## Performance Metrics

`;
    markdown += `| Test Name | Operation | Duration (ms) | Status | Response Size (bytes) |
`;
    markdown += `|-----------|-----------|---------------|--------|-----------------------|
`;

    metrics.forEach((metric) => {
      const status = metric.success
        ? "✅ Pass"
        : `❌ Fail${metric.errorType ? ` (${metric.errorType})` : ""}`;
      const size = metric.responseSize
        ? metric.responseSize.toLocaleString()
        : "N/A";
      markdown += `| ${metric.testName} | ${
        metric.operation
      } | ${metric.duration.toFixed(2)} | ${status} | ${size} |
`;
    });

    // Performance Analysis
    markdown += `
## Performance Analysis

`;

    const queryMetrics = metrics.filter(
      (m) => m.operation === "Query" && m.success
    );
    const mutationMetrics = metrics.filter(
      (m) => m.operation === "Mutation" && m.success
    );

    if (queryMetrics.length > 0) {
      const avgQueryTime =
        queryMetrics.reduce((sum, m) => sum + m.duration, 0) /
        queryMetrics.length;
      const slowestQuery = queryMetrics.reduce((prev, current) =>
        prev.duration > current.duration ? prev : current
      );

      markdown += `### Query Performance
`;
      markdown += `- **Average Query Time:** ${avgQueryTime.toFixed(2)}ms
`;
      markdown += `- **Slowest Query:** ${
        slowestQuery.testName
      } (${slowestQuery.duration.toFixed(2)}ms)

`;
    }

    if (mutationMetrics.length > 0) {
      const avgMutationTime =
        mutationMetrics.reduce((sum, m) => sum + m.duration, 0) /
        mutationMetrics.length;
      const slowestMutation = mutationMetrics.reduce((prev, current) =>
        prev.duration > current.duration ? prev : current
      );

      markdown += `### Mutation Performance
`;
      markdown += `- **Average Mutation Time:** ${avgMutationTime.toFixed(2)}ms
`;
      markdown += `- **Slowest Mutation:** ${
        slowestMutation.testName
      } (${slowestMutation.duration.toFixed(2)}ms)

`;
    }

    // Failed Tests Details
    const failedTests = metrics.filter((m) => !m.success);
    if (failedTests.length > 0) {
      markdown += `## Failed Tests

`;
      failedTests.forEach((test) => {
        markdown += `### ${test.testName}
`;
        markdown += `- **Operation:** ${test.operation}
`;
        markdown += `- **Error Type:** ${test.errorType || "Unknown"}
`;
        markdown += `- **Duration:** ${test.duration.toFixed(2)}ms

`;
      });
    }

    return markdown;
  }
}
