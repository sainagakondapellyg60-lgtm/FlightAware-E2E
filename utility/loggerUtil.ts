import * as winston from 'winston';
import fs from 'fs';
import path from 'path';

export type TestLogger = {
  info: (message: string) => void;
  debug: (message: string) => void;
  warn: (message: string) => void;
  error: (message: string) => void;
};
const RUN_FOLDER = new Date()
  .toLocaleString('sv-SE', {
    timeZone: 'Asia/Kolkata'
  })
  .slice(0, 10)
  .replace(' ', '_')
  .replace(/:/g, '-');

const LOG_ROOT = 'logs';

const ensureDir = (dirPath: string) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const sanitizeSegment = (value: string) =>
  value
    .trim()
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, '-')
    .replace(/\s+/g, '_')
    .replace(/-+/g, '-')
    .replace(/_+/g, '_')
    .slice(0, 80) || 'test';

const getDateFolder = (date = new Date()) =>
  date.toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' }).split(' ')[0];

const getTimeStamp = (date = new Date()) =>
  date.toLocaleString('sv-SE', { timeZone: 'Asia/Kolkata' }).split(' ')[1].replace(/[:.]/g, '-').replace(/Z$/, '');

const createLogFormat = () =>
  winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ level, message, timestamp, caller }) => {
      return `${timestamp} [${level.toUpperCase()}] [${caller}]: ${message}`;
    })
  );

const getSharedLogPath = () => {
  ensureDir(LOG_ROOT);
  return path.join(LOG_ROOT, 'test.log');
};

const getPerTestLogPath = (testTitle: string) => {
  const runDir = path.join(
  LOG_ROOT,
  RUN_FOLDER
);
ensureDir(runDir);
  return path.join(runDir, `${sanitizeSegment(testTitle)}.log`);
};

const buildLogger = (testTitle?: string) => {
  const transports: winston.transport[] = [
    new winston.transports.Console(),
    new winston.transports.File({ filename: getSharedLogPath() })
  ];

  if (testTitle) {
    transports.push(
      new winston.transports.File({ filename: getPerTestLogPath(testTitle) })
    );
  }

  return winston.createLogger({
    level: process.env.LOG_LEVEL || 'debug',
    format: createLogFormat(),
    transports
  });
};

/**
 * Extract caller info (same as yours, slightly cleaned)
 */
const getCallerInfo = () => {
  const stack = new Error().stack;
  if (!stack) return 'unknown';

  const stackLines = stack.split('\n');

  for (const line of stackLines) {
    // Skip internal stuff
    if (
      line.includes('node_modules') ||
      line.includes('internal') ||
      line.includes('loggerUtil')
    ) {
      continue;
    }

    // Case 1: with parentheses
    let match = line.match(/\((.*):(\d+):(\d+)\)/);

    // Case 2: without parentheses (YOUR CASE)
    if (!match) {
      match = line.match(/at (.*):(\d+):(\d+)/);
    }

    if (match) {
      const fullPath = match[1];
      const lineNumber = match[2];

      const fileName = fullPath.split(/[\\/]/).pop();

      return `${fileName}:${lineNumber}`;
    }
  }

  return 'unknown';
};
const writeLog = (loggerInstance: winston.Logger, level: keyof TestLogger, message: string) => {
  loggerInstance.log(level, message, { caller: getCallerInfo() });
};

const formatMessage = (testTitle: string | undefined, message: string) => {
  return testTitle ? `[${testTitle}] ${message}` : message;
};

export const createTestLogger = (testTitle?: string): TestLogger => {
  const loggerInstance = buildLogger(testTitle);

  return {
    info: (message: string) => writeLog(loggerInstance, 'info', formatMessage(testTitle, message)),
    debug: (message: string) => writeLog(loggerInstance, 'debug', formatMessage(testTitle, message)),
    warn: (message: string) => writeLog(loggerInstance, 'warn', formatMessage(testTitle, message)),
    error: (message: string) => writeLog(loggerInstance, 'error', formatMessage(testTitle, message))
  };
};

export const logger = createTestLogger();
