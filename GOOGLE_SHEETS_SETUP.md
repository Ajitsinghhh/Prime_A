# Google Sheets Integration Setup Guide

This guide will help you set up Google Sheets integration to automatically save all form submissions.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "Prime IVF Form Submissions" (or any name you prefer)
4. Note the sheet name (usually "Sheet1" by default)

## Step 2: Create Google Apps Script

1. In your Google Sheet, go to **Extensions** > **Apps Script**
2. Delete all the default code in the editor
3. Copy the entire content from `google-apps-script.js` file
4. Paste it into the Apps Script editor
5. If your sheet name is not "Sheet1", change line 20:
   ```javascript
   const SHEET_NAME = 'Sheet1'; // Change to your sheet name
   ```
6. Click **Save** (Ctrl+S or Cmd+S)
7. Give your project a name (e.g., "Prime IVF Form Handler")

## Step 3: Deploy as Web App

1. Click **Deploy** > **New deployment**
2. Click the gear icon (⚙️) next to "Select type"
3. Choose **Web app**
4. Fill in the details:
   - **Description**: Prime IVF Form Handler
   - **Execute as**: Me (your email)
   - **Who has access**: Anyone
5. Click **Deploy**
6. Click **Authorize access** when prompted
7. Choose your Google account
8. Click **Advanced** > **Go to [Project Name] (unsafe)**
9. Click **Allow** to grant permissions
10. **Copy the Web App URL** (it will look like: `https://script.google.com/macros/s/...`)

## Step 4: Update Your Website

1. Open `script.js` file
2. Find this line (around line 40):
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_SCRIPT_URL_HERE';
   ```
3. Replace `'YOUR_GOOGLE_SCRIPT_URL_HERE'` with your copied Web App URL:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec';
   ```
4. Save the file

## Step 5: Test the Integration

1. Open your website
2. Fill out any form (Hero Form, Contact Form, Callback, etc.)
3. Submit the form
4. Check your Google Sheet - you should see a new row with:
   - Timestamp
   - Form Type
   - Name
   - Phone
   - City

## Columns Created Automatically

The script will automatically create these columns in your Google Sheet:
- **Timestamp**: Date and time of submission (IST)
- **Form Type**: Type of form (Hero Form, Contact Form, Callback Request, etc.)
- **Name**: User's name
- **Phone**: User's phone number
- **City**: User's city

## Troubleshooting

### Data not appearing in Google Sheet?
1. Check that the Web App URL is correct in `script.js`
2. Make sure you deployed the script with "Anyone" access
3. Check the browser console (F12) for any errors
4. Verify the sheet name matches in the Apps Script code

### Permission errors?
1. Make sure you authorized the script when deploying
2. Try redeploying the script
3. Check that "Execute as" is set to "Me"

### Script not working?
1. Check the Apps Script execution log (View > Execution log)
2. Make sure the sheet name in the script matches your actual sheet name
3. Verify the script is saved and deployed

## Security Note

The Web App URL is public, but only you can modify the script. The script will only append data to your sheet and cannot delete or modify existing data.

## Support

If you encounter any issues, check:
- Browser console for JavaScript errors
- Google Apps Script execution log
- Make sure all form fields have the correct IDs in your HTML

