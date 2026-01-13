/**
 * Example: Using the Google Sheets API
 * 
 * Before running this file:
 * 1. Ensure service_key.json is in the project root
 * 2. Share your spreadsheet with the service account email
 * 3. Set your spreadsheet ID in .env
 */

import 'dotenv/config';
import { initializeAuth, getSheetData, getMultipleRanges } from './index.js';

async function main() {
  try {
    // Initialize authentication
    console.log('Initializing authentication...\n');
    await initializeAuth();

    // Example 1: Get data from a single range
    console.log('📊 Fetching data from Sheet1!A1:D10...');
    const data = await getSheetData(
      process.env.TEST_SHEET_ID,
      'Sheet1!A1:D10'
    );
    
    if (data.length > 0) {
      console.log(`✓ Retrieved ${data.length} rows`);
      console.log('First row:', data[0]);
    } else {
      console.log('No data found in range');
    }

    // Example 2: Get multiple ranges (if you have multiple sheets)
    // Uncomment to test:
    /*
    console.log('\n📊 Fetching multiple ranges...');
    const multiData = await getMultipleRanges(
      process.env.TEST_SHEET_ID,
      ['Sheet1!A1:D10', 'Sheet2!A1:B5']
    );
    
    console.log('Sheet1 data:', multiData['Sheet1!A1:D10']);
    console.log('Sheet2 data:', multiData['Sheet2!A1:B5']);
    */

  } catch (error) {
    console.error('❌ Error:', error.message);
    
    if (error.message.includes('The caller does not have permission')) {
      console.log('\n💡 Solution: Share your spreadsheet with this email:');
      console.log('   sheets@eco-emissary-484012-i1.iam.gserviceaccount.com');
      console.log('   (Email from service_key.json client_email field)');
    }
    
    process.exit(1);
  }
}

main();
