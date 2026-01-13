import { describe, it, expect, beforeAll } from 'bun:test';
import { getSheetData, initializeAuth } from './index.js';
import 'dotenv/config';

describe('getSheetData', () => {
  beforeAll(async () => {
    // Initialize authentication before running tests
    await initializeAuth();
  });

  it('should return rows when data is found', async () => {
    const result = await getSheetData(
      process.env.TEST_SHEET_ID,
      'Film!A1:D10'
    );

    console.log('Result:', result);

    // Since the actual data in the sheet may vary, we will just check if result is an array.
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });
});
