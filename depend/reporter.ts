// src/utils/reporter.ts
import fs from "fs";
import path from "path";
import pc from "picocolors";

// Define interfaces for structuring test results
interface TestResult {
  name: string;
  status: "passed" | "failed";
  duration: number;
  error?: string;
}

interface TestSuite {
  name: string;
  results: TestResult[];
}

// A store for all test suite results
const suites: TestSuite[] = [];

/**
 * Adds a new test suite to the reporter.
 * @param name - The name of the test suite.
 */
export function addSuite(name: string) {
  suites.push({ name, results: [] });
}

/**
 * Adds a test result to the current suite.
 * @param result - The result of a single test case.
 */
export function addTestResult(result: TestResult) {
  if (suites.length > 0) {
    suites[suites.length - 1].results.push(result);
  }
}

/**
 * Logs the test results to the console with beautiful formatting.
 */
export function logToConsole() {
  console.log(pc.bold(pc.blue("\nGraphQL API Test Report\n")));
  suites.forEach((suite) => {
    console.log(pc.bold(`\n${pc.magenta("SUITE:")} ${suite.name}`));
    suite.results.forEach((result) => {
      const status =
        result.status === "passed" ? pc.green("✔ PASS") : pc.red("✖ FAIL");
      const duration = pc.gray(`(${result.duration.toFixed(2)}ms)`);
      console.log(`  ${status} ${result.name} ${duration}`);
      if (result.status === "failed" && result.error) {
        console.log(pc.red(`    Error: ${result.error}`));
      }
    });
  });
}

/**
 * Generates a detailed Markdown report from the test results.
 */
export function generateMarkdownReport() {
  let markdown = `# GraphQL API Test Report\n\n`;
  markdown += `**Date:** ${new Date().toLocaleString()}\n\n`;

  suites.forEach((suite) => {
    markdown += `## ${suite.name}\n\n`;
    markdown += `| Status | Test Case | Duration (ms) |\n`;
    markdown += `|:------:|:----------|--------------:|\n`;
    suite.results.forEach((result) => {
      const statusIcon = result.status === "passed" ? "✅" : "❌";
      markdown += `| ${statusIcon} | ${result.name} | ${result.duration.toFixed(
        2
      )} |\n`;
    });
    markdown += `\n`;
  });

  const reportPath = path.join(process.cwd(), "test-report.md");
  fs.writeFileSync(reportPath, markdown);
  console.log(pc.bold(pc.blue(`\nDetailed report saved to: ${reportPath}\n`)));
}
