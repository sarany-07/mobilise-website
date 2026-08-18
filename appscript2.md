# MOBILISE contact form — Google Sheets only

This version only stores contact-form submissions in Google Sheets. It does not send emails.

```javascript
const SPREADSHEET_ID = 'PASTE_SPREADSHEET_ID_HERE';
const SHEET_NAME = 'Sheet1';

function doPost(e) {
  try {
    if (!e || !e.parameter) {
      throw new Error(
        'doPost cannot be run directly. Run testDoPost() or submit the website form.'
      );
    }

    const data = e.parameter;

    const name = String(data.Name || '').trim();
    const email = String(data.Email || '').trim();
    const comments = String(data.Comments || '').trim();
    const submissionDate = String(data.Date || '').trim();

    if (!name || !email || !comments) {
      throw new Error('Name, email and comments are required.');
    }

    const sheet = SpreadsheetApp
      .openById(SPREADSHEET_ID)
      .getSheetByName(SHEET_NAME);

    if (!sheet) {
      throw new Error('Sheet tab not found: ' + SHEET_NAME);
    }

    // Sheet1 columns: Name | Email | Comments | Date
    sheet.appendRow([
      name,
      email,
      comments,
      submissionDate || new Date()
    ]);

    return jsonResponse_({
      success: true,
      message: 'Submission stored successfully.'
    });
  } catch (error) {
    console.error(error);

    return jsonResponse_({
      success: false,
      message: error.message
    });
  }
}

// Run this function from Apps Script to test the Sheet connection.
function testDoPost() {
  const testEvent = {
    parameter: {
      Name: 'Test User',
      Email: 'test@example.com',
      Comments: 'This is a test submission.',
      Date: new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata'
      })
    }
  };

  const result = doPost(testEvent);
  Logger.log(result.getContent());
}

function jsonResponse_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## Sheet setup

The spreadsheet file can be named `MOBILISE contact form`. The worksheet tab must be named:

```text
Sheet1
```

Use these columns in the first row:

```text
Name | Email | Comments | Date
```

Copy the spreadsheet ID from its URL:

```text
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
```

Paste it here:

```javascript
const SPREADSHEET_ID = 'YOUR_ACTUAL_SPREADSHEET_ID';
```

## Deployment

1. Select **Deploy → New deployment → Web app**.
2. Set **Execute as** to **Me**.
3. Set access to **Anyone**.
4. Authorize spreadsheet access.
5. Run `testDoPost()` and confirm that a test row appears in `Sheet1`.
6. Copy the production `/exec` URL into `scriptURL` in `contact/script.js`.
7. After future changes, update the deployment with a new version.

