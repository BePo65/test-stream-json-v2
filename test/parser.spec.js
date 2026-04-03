// During the test the env variable is set to test
process.env.NODE_ENV = 'test';

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { pipeline } from 'node:stream/promises';
import { beforeEach, describe, it } from 'node:test';
import url from 'node:url';

import { parser } from 'stream-json';
import { streamArray } from 'stream-json/streamers/stream-array.js';
import StreamTest from 'streamtest';

import { createJsonReadable } from '../lib/util-stream.js';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

const packageShortJsonPath = path
  .resolve(__dirname, 'fixture', 'package.short.test.json')
  .replace(/(\s+)/g, '\\$1');

const parseResultPath = path
  .resolve(__dirname, 'fixture', 'parser.result.json')
  .replace(/(\s+)/g, '\\$1');

const streamArrayResultPath = path
  .resolve(__dirname, 'fixture', 'streamArray.result.json')
  .replace(/(\s+)/g, '\\$1');

describe('stream-json', () => {
  beforeEach(() => {
    process.env.NODE_ENV = 'test';
  });

  it('parse', async () => {
    const expectedParseResult = JSON.parse(readFileSync(parseResultPath, 'utf8'));
    const [outputStream, resultPromise] = StreamTest.toObjects();

    await pipeline(
      createJsonReadable(packageShortJsonPath),
      parser.asStream(),
      outputStream
    );
    const result = await resultPromise;

    assert.equal(result.length, 118);
    assert.deepStrictEqual(result, expectedParseResult);
  });

  it('parse + streamArray', async () => {
    const expectedParseResult = JSON.parse(readFileSync(streamArrayResultPath, 'utf8'));
    const [outputStream, resultPromise] = StreamTest.toObjects();

    await pipeline(createJsonReadable(
      packageShortJsonPath),
      parser.asStream(),
      streamArray.asStream(),
      outputStream
    );
    const result = await resultPromise;

    assert.equal(result.length, 2);
    assert.deepStrictEqual(result, expectedParseResult);
  });
});
