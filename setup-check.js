#!/usr/bin/env node

/**
 * Setup verification script for Google Sheets API
 * Run with: node setup-check.js
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log('🔍 Google Sheets API Setup Verification\n');

// Check 1: Service Key File
console.log('1. Checking service_key.json...');
const serviceKeyPath = path.join(__dirname, 'service_key.json');
if (fs.existsSync(serviceKeyPath)) {
  try {
    const keyData = JSON.parse(fs.readFileSync(serviceKeyPath, 'utf-8'));
    console.log('   ✓ service_key.json found');
    console.log(`   ✓ Project ID: ${keyData.project_id}`);
    console.log(`   ✓ Service Account Email: ${keyData.client_email}`);
    
    if (!keyData.private_key) {
      console.log('   ✗ WARNING: private_key is missing from service_key.json');
    }
  } catch (e) {
    console.log('   ✗ service_key.json is not valid JSON');
  }
} else {
  console.log(`   ✗ service_key.json not found at ${serviceKeyPath}`);
  console.log('     Run: touch service_key.json and add your credentials');
}

// Check 2: Environment Variables
console.log('\n2. Checking environment variables...');
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  if (envContent.includes('TEST_SHEET_ID')) {
    console.log('   ✓ TEST_SHEET_ID is set in .env');
  } else {
    console.log('   ✗ TEST_SHEET_ID is not set in .env');
  }
} else {
  console.log('   ✗ .env file not found');
}

// Check 3: Dependencies
console.log('\n3. Checking dependencies...');
const packageJsonPath = path.join(__dirname, 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
const requiredDeps = ['googleapis', '@google-cloud/local-auth'];
const nodeModulesPath = path.join(__dirname, 'node_modules');

requiredDeps.forEach(dep => {
  const depPath = path.join(nodeModulesPath, dep);
  if (fs.existsSync(depPath)) {
    console.log(`   ✓ ${dep} is installed`);
  } else {
    console.log(`   ✗ ${dep} is not installed`);
    console.log('     Run: npm install or bun install');
  }
});

// Check 4: .gitignore
console.log('\n4. Checking .gitignore...');
const gitignorePath = path.join(__dirname, '.gitignore');
if (fs.existsSync(gitignorePath)) {
  const gitignoreContent = fs.readFileSync(gitignorePath, 'utf-8');
  if (gitignoreContent.includes('service_key.json')) {
    console.log('   ✓ service_key.json is in .gitignore');
  } else {
    console.log('   ⚠ service_key.json is NOT in .gitignore');
    console.log('   Add this line to .gitignore: service_key.json');
  }
} else {
  console.log('   ⚠ .gitignore not found');
}

console.log('\n' + '='.repeat(50));
console.log('Next Steps:');
console.log('1. Ensure service_key.json is in the project root');
console.log('2. Share your spreadsheet with the service account email');
console.log('3. Set TEST_SHEET_ID in .env');
console.log('4. Run: bun test');
console.log('='.repeat(50));
