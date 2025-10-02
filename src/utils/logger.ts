import chalk from "chalk";

export class TestLogger {
  info(message: string): void {
    console.log(chalk.blue("ℹ"), message);
  }

  success(message: string): void {
    console.log(chalk.green("✓"), message);
  }

  error(message: string): void {
    console.log(chalk.red("✗"), message);
  }

  warning(message: string): void {
    console.log(chalk.yellow("⚠"), message);
  }

  logPerformance(testName: string, duration: number, success: boolean): void {
    const color = success ? chalk.green : chalk.red;
    const icon = success ? "✓" : "✗";
    const durationColor =
      duration > 1000 ? chalk.red : duration > 500 ? chalk.yellow : chalk.green;

    console.log(
      `${color(icon)} ${testName} ${durationColor(`${duration.toFixed(2)}ms`)}`
    );
  }

  logTestSuite(suiteName: string): void {
    console.log(`\n${chalk.bold.cyan(`📋 ${suiteName}`)}`);
    console.log(chalk.gray("─".repeat(50)));
  }

  logSummary(
    passed: number,
    failed: number,
    total: number,
    duration: number
  ): void {
    console.log(`\n${chalk.bold("Test Summary:")}`);
    console.log(`${chalk.green("Passed:")} ${passed}`);
    console.log(`${chalk.red("Failed:")} ${failed}`);
    console.log(`${chalk.blue("Total:")} ${total}`);
    console.log(`${chalk.magenta("Duration:")} ${duration.toFixed(2)}ms`);
  }
}
