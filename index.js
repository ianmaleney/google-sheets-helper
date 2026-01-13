import { google } from 'googleapis';
import path from 'node:path';
import process from 'node:process';
import fs from 'node:fs';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets.readonly'];
let sheetsClient = null;

/**
 * Initialize the Google Sheets API client using service account credentials
 * @returns {Promise<void>}
 */
export const initializeAuth = async () => {
  if (sheetsClient) {
    return; // Already initialized
  }

  try {
    const keyPath = path.join(process.cwd(), 'service_key.json');
    
    if (!fs.existsSync(keyPath)) {
      throw new Error(`Service key not found at ${keyPath}`);
    }

    const keyData = JSON.parse(fs.readFileSync(keyPath, 'utf-8'));

    const auth = new google.auth.GoogleAuth({
      credentials: keyData,
      scopes: SCOPES,
    });

    sheetsClient = google.sheets({
      version: 'v4',
      auth: auth,
    });

    console.log('✓ Google Sheets API authentication initialized successfully');
  } catch (error) {
    console.error('✗ Failed to initialize authentication:', error.message);
    throw error;
  }
};

/**
 * Get data from a Google Sheet
 * @param {string} spreadsheet_id - The spreadsheet ID
 * @param {string} range - The range to read (e.g., 'Sheet1!A1:D10')
 * @returns {Promise<Array>} Array of rows
 */
export const getSheetData = async (spreadsheet_id, range) => {
  // Ensure authentication is initialized
  if (!sheetsClient) {
    await initializeAuth();
  }

  try {
    // Get the values from the spreadsheet.
    const result = await sheetsClient.spreadsheets.values.get({
      spreadsheetId: spreadsheet_id,
      range: range,
    });

    const rows = result.data.values;

    if (!rows || rows.length === 0) {
      console.log('No data found.');
      return [];
    }

    return rows;
  } catch (error) {
    console.error(`Failed to fetch sheet data: ${error.message}`);
    throw error;
  }
};

/**
 * Get multiple ranges from a Google Sheet
 * @param {string} spreadsheet_id - The spreadsheet ID
 * @param {Array<string>} ranges - Array of ranges to read
 * @returns {Promise<Object>} Object with ranges as keys and data as values
 */
export const getMultipleRanges = async (spreadsheet_id, ranges) => {
  if (!sheetsClient) {
    await initializeAuth();
  }

  try {
    const result = await sheetsClient.spreadsheets.values.batchGet({
      spreadsheetId: spreadsheet_id,
      ranges: ranges,
    });

    const data = {};
    result.data.valueRanges.forEach((range, index) => {
      data[ranges[index]] = range.values || [];
    });

    return data;
  } catch (error) {
    console.error(`Failed to fetch multiple ranges: ${error.message}`);
    throw error;
  }
};

