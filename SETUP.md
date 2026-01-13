# Google Sheets API Setup Guide

## Overview
This project provides a working authentication flow for the Google Sheets API using service account credentials.

## Prerequisites
- A Google Cloud Project with the Sheets API enabled
- Service account key (JSON file)

## Setup Steps

### 1. Create a Service Account (if you haven't already)

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select an existing one
3. Navigate to **Service Accounts** (Search for "Service Accounts")
4. Click **Create Service Account**
5. Fill in the service account details
6. Click **Create and Continue**
7. Grant the service account "Editor" role (or minimal "Sheets Editor" role)
8. Click **Create Key** and select **JSON** format
9. Save the JSON file as `service_key.json` in the root of this project

### 2. Share Your Spreadsheet with the Service Account

1. Open the spreadsheet you want to access
2. Get your spreadsheet ID from the URL: `https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit`
3. Click **Share** on the spreadsheet
4. In the service account JSON file, find the `client_email` field
5. Share the spreadsheet with this email address
6. Grant it **Viewer** access (or **Editor** if you need write permissions)

### 3. Set Environment Variables

Create or update `.env` file:

```
TEST_SHEET_ID=your_spreadsheet_id_here
```

## Usage

### Basic Usage

```javascript
import { initializeAuth, getSheetData } from './index.js';

// Initialize authentication (call once at app startup)
await initializeAuth();

// Fetch data from a specific range
const data = await getSheetData('your-spreadsheet-id', 'Sheet1!A1:D10');
console.log(data);
```

### Get Multiple Ranges

```javascript
import { initializeAuth, getMultipleRanges } from './index.js';

await initializeAuth();

const data = await getMultipleRanges('your-spreadsheet-id', [
  'Sheet1!A1:D10',
  'Sheet2!A1:B5'
]);

console.log(data['Sheet1!A1:D10']);
console.log(data['Sheet2!A1:B5']);
```

## Running Tests

```bash
bun test
```

## Troubleshooting

### "The caller does not have permission" Error
- Ensure the spreadsheet is shared with the service account email
- Check that the service account has at least **Viewer** access

### "Service key not found" Error
- Verify `service_key.json` exists in the project root
- Check file permissions

### Authentication Timeout
- The first authentication may take a few seconds
- Ensure your internet connection is stable

## Architecture

### `initializeAuth()`
- Initializes the Google Sheets API client once
- Uses service account credentials from `service_key.json`
- Caches the client for subsequent calls

### `getSheetData(spreadsheetId, range)`
- Fetches data from a single range
- Returns an array of rows
- Returns empty array if no data found

### `getMultipleRanges(spreadsheetId, ranges)`
- Fetches data from multiple ranges in one call
- Returns an object with ranges as keys and data as values
- More efficient for bulk reads

## Security Notes

- **Never commit** `service_key.json` to version control
- Add `service_key.json` to `.gitignore` (already done)
- Rotate service account keys regularly
- Use environment variables for sensitive data
