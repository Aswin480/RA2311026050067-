import { sendLog } from './api.js';

/**
 * Sends a log entry to the evaluation service. Async-safe and fails silently.
 * @param {string} stack - Valid stacks: "backend", "frontend"
 * @param {string} level - Valid levels: "debug", "info", "warn", "error", "fatal"
 * @param {string} pkg - The package name (e.g. "api", "component", "utils", etc.)
 * @param {string} message - The log message
 */
export async function Log(stack, level, pkg, message) {
  const logData = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: pkg.toLowerCase(),
    message: String(message)
  };

  // Fire and forget, catching any errors silently
  sendLog(logData).catch(() => {});
}
