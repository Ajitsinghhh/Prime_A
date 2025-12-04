/**
 * Google Apps Script Code for Google Sheets Integration
 * 
 * SETUP INSTRUCTIONS:
 * 
 * 1. Create a Google Sheet:
 *    - Go to https://sheets.google.com
 *    - Create a new spreadsheet
 *    - Name it "Prime IVF Form Data" (or any name you prefer)
 * 
 * 2. Get your Sheet ID:
 *    - Open your Google Sheet
 *    - Look at the URL in your browser
 *    - The Sheet ID is the long string between /d/ and /edit
 *    - Example: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
 *    - Copy the YOUR_SHEET_ID_HERE part
 * 
 * 3. Update the SHEET_ID below:
 *    - Replace 'YOUR_SHEET_ID_HERE' with your actual Sheet ID
 *    - Example: const SHEET_ID = '1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t';
 * 
 * 4. Create Google Apps Script:
 *    - Go to https://script.google.com
 *    - Click "New project"
 *    - Delete any existing code
 *    - Copy and paste the code below into the Apps Script editor
 *    - Update the SHEET_ID constant with your Sheet ID
 *    - Click "Save" (Ctrl+S or Cmd+S)
 *    - Name your project (e.g., "Prime IVF Form Handler")
 * 
 * 5. Deploy as Web App:
 *    - Click on "Deploy" → "New deployment"
 *    - Click the gear icon (⚙️) next to "Select type" and choose "Web app"
 *    - Set the following:
 *      - Description: "Prime IVF Form Handler"
 *      - Execute as: "Me"
 *      - Who has access: "Anyone" (important!)
 *    - Click "Deploy"
 *    - Copy the Web App URL (it will look like: https://script.google.com/macros/s/.../exec)
 * 
 * 6. Update your script.js file:
 *    - Open script.js in your project
 *    - Find the line: const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';
 *    - Replace 'YOUR_GOOGLE_APPS_SCRIPT_URL' with the Web App URL you copied
 *    - Save the file
 * 
 * 7. Test the form:
 *    - Submit a test form on your website
 *    - Check your Google Sheet - columns will be created automatically and data will appear
 * 
 * NOTE: The first time you deploy, you may need to authorize the script:
 *    - Click "Authorize access"
 *    - Choose your Google account
 *    - Click "Advanced" → "Go to [Project Name] (unsafe)"
 *    - Click "Allow"
 */

// IMPORTANT: Replace this with your Google Sheet ID
// You can find it in your Google Sheet URL: https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
const SHEET_ID = '1vgMnyKhvSev46mL7fW_7lPxRiCLE4MhqlUHZsWBLjro';

// Sheet name (tab name) - change if your sheet tab has a different name
const SHEET_NAME = 'Sheet1';

// Column headers - these will be created automatically
const COLUMN_HEADERS = [
  'Timestamp',
  'Name',
  'Phone',
  'City'
];

/**
 * Function to get or create the sheet and ensure headers exist
 */
function getSheet() {
  try {
    // Validate Sheet ID
    if (SHEET_ID === 'YOUR_SHEET_ID_HERE' || !SHEET_ID) {
      throw new Error('Sheet ID not configured. Please update SHEET_ID constant in the script.');
    }
    
    // Open the spreadsheet by ID
    const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
    
    // Get the sheet by name (or create one if it doesn't exist)
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);
    
    if (!sheet) {
      // If sheet doesn't exist, create it
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }
    
    // Check if headers exist (check if first row is empty or doesn't match)
    const lastColumn = sheet.getLastColumn();
    const firstRow = sheet.getRange(1, 1, 1, Math.max(lastColumn, COLUMN_HEADERS.length)).getValues()[0];
    const hasHeaders = firstRow[0] === COLUMN_HEADERS[0];
    
    if (!hasHeaders) {
      // Set the headers in the first row
      sheet.getRange(1, 1, 1, COLUMN_HEADERS.length).setValues([COLUMN_HEADERS]);
      
      // Format the header row (make it bold and add background color)
      const headerRange = sheet.getRange(1, 1, 1, COLUMN_HEADERS.length);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#EC008C'); // Prime IVF brand color
      headerRange.setFontColor('#ffffff');
      headerRange.setHorizontalAlignment('center');
      
      // Freeze the header row
      sheet.setFrozenRows(1);
      
      // Format timestamp column
      const timestampColumn = 1;
      sheet.getRange(1, timestampColumn).setNumberFormat('dd/mm/yyyy hh:mm');
      sheet.setColumnWidth(timestampColumn, 160);
      
      // Auto-resize other columns
      sheet.autoResizeColumns(2, COLUMN_HEADERS.length - 1);
    }
    
    return sheet;
  } catch (error) {
    Logger.log('Error in getSheet: ' + error.toString());
    throw new Error('Error accessing sheet: ' + error.toString());
  }
}

function doPost(e) {
  try {
    // Validate Sheet ID
    if (SHEET_ID === 'YOUR_SHEET_ID_HERE' || !SHEET_ID) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'Sheet ID not configured. Please update SHEET_ID constant in the script.'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Parse the incoming data
    let data;
    let rawData = '';
    
    // Handle different content types
    if (e.postData && e.postData.contents) {
      rawData = e.postData.contents;
    } else if (e.parameter && e.parameter.data) {
      rawData = e.parameter.data;
    } else {
      throw new Error('No data received');
    }
    
    try {
      data = JSON.parse(rawData);
    } catch (parseError) {
      // Log error for debugging
      Logger.log('Parse error: ' + parseError.toString());
      Logger.log('Received raw data: ' + rawData);
      throw new Error('Invalid JSON data: ' + parseError.toString());
    }
    
    // Log received data for debugging
    Logger.log('Received data: ' + JSON.stringify(data));
    
    // Get the sheet (will create headers if needed)
    const sheet = getSheet();
    
    // Prepare timestamp
    let timestamp;
    if (data.timestamp) {
      timestamp = new Date(data.timestamp);
    } else {
      timestamp = new Date();
    }
    
    // Prepare the row data in the correct order matching COLUMN_HEADERS
    const rowData = [
      timestamp,                    // Timestamp
      data.name || '',              // Name
      data.phone || '',            // Phone
      data.city || ''               // City
    ];
    
    // Get the next row number
    const nextRow = sheet.getLastRow() + 1;
    
    // Set the values in the row
    const range = sheet.getRange(nextRow, 1, 1, rowData.length);
    range.setValues([rowData]);
    
    // Format the timestamp column
    const timestampColumn = 1;
    const timestampRange = sheet.getRange(nextRow, timestampColumn);
    timestampRange.setNumberFormat('dd/mm/yyyy hh:mm');
    
    // Format phone column as text to prevent number formatting issues
    const phoneColumn = 3;
    sheet.getRange(nextRow, phoneColumn).setNumberFormat('@');
    
    // Auto-resize columns for better readability
    sheet.autoResizeColumns(1, COLUMN_HEADERS.length);
    
    // Return success response
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Data saved successfully'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Log error for debugging
    Logger.log('Error in doPost: ' + error.toString());
    Logger.log('Stack: ' + error.stack);
    
    // Return error response
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Optional: Function to handle GET requests (for testing)
function doGet(e) {
  try {
    if (SHEET_ID === 'YOUR_SHEET_ID_HERE' || !SHEET_ID) {
      return ContentService.createTextOutput('Sheet ID not configured. Please update SHEET_ID constant.')
        .setMimeType(ContentService.MimeType.TEXT);
    }
    
    // Test connection to sheet
    const sheet = getSheet();
    const lastRow = sheet.getLastRow();
    
    return ContentService.createTextOutput(
      'Prime IVF Form Handler is running!\n' +
      'Sheet ID: ' + SHEET_ID + '\n' +
      'Sheet Name: ' + SHEET_NAME + '\n' +
      'Total rows in sheet: ' + lastRow
    ).setMimeType(ContentService.MimeType.TEXT);
  } catch (error) {
    return ContentService.createTextOutput('Error: ' + error.toString())
      .setMimeType(ContentService.MimeType.TEXT);
  }
}

// Test function to verify the script works
function test() {
  const testData = {
    name: 'Test User',
    phone: '1234567890',
    city: 'Test City',
    formType: 'Test Form',
    timestamp: new Date().toISOString()
  };
  
  const mockEvent = {
    postData: {
      contents: JSON.stringify(testData)
    }
  };
  
  const result = doPost(mockEvent);
  Logger.log(result.getContent());
}
