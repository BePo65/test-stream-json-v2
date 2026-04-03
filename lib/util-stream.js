import fs from 'node:fs';
import path from 'node:path';
import { stdin } from 'node:process';

/**
 * Create a readable stream for the file path given or use stdin.
 * @param {string} filePath - full path to the license-report generated json file
 * @returns {object} readable stream for license-report json result
 */
export const createJsonReadable = (filePath) => {
  let jsonStream;

  if (!filePath) {
    jsonStream = stdin;
  } else {
    const sourcePath = path.resolve(filePath);
    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Source file ${sourcePath} does not exist`);
    }

    jsonStream = fs.createReadStream(sourcePath);
  }

  return jsonStream;
};

export default {
  createJsonReadable,
};
