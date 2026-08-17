# MOBILISE contact form — Google Apps Script

Replace the email addresses and `SPREADSHEET_ID`, then deploy this script as a web app.

```javascript
const RECIPIENT_EMAILS = [
  'saran@mobilise.agency',
  'tejaballa@mobilise.agency',
  // Add more email addresses here.
];

const SPREADSHEET_ID = '1CyqG9usWxnkD7JwsJza-w3oudwOVT7TDkxIJzJRPk_s';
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
    const brand = String(data.BrandName || '').trim();
    const service = String(data.Service || '').trim();
    const email = String(data.Email || '').trim();
    const submissionDate = String(data.Date || '').trim();

    if (!name || !brand || !service || !email) {
      throw new Error('All form fields are required.');
    }

    const submittedAt = new Date();

    // Save the submission in Google Sheets.
    const sheet = SpreadsheetApp
      .openById(SPREADSHEET_ID)
      .getSheetByName(SHEET_NAME);

    if (!sheet) {
      throw new Error('Sheet tab not found: ' + SHEET_NAME);
    }

    // Matches Sheet1 columns: Name | BrandName | Service | Email | Date
    sheet.appendRow([name, brand, service, email, submissionDate]);

    // Send one notification email to all configured recipients.
    const recipients = RECIPIENT_EMAILS.join(',');

    const subject = '[MOBILISE Website] New enquiry from ' + brand;

    const htmlBody = `
      <table cellpadding="12" cellspacing="0" style="
        width:100%;
        max-width:600px;
        border-collapse:collapse;
        border-top:6px solid #0A919B;
        font-family:Arial,sans-serif;
        color:#171717;">
        ${tableRow_('Name', name)}
        ${tableRow_('Brand / Company', brand)}
        ${tableRow_('Service', service)}
        ${tableRow_('Email', email)}
        ${tableRow_('Submitted', submissionDate || submittedAt.toLocaleString())}
        <tr>
          <td colspan="2" style="
            padding:16px;
            background:#12474C;
            color:#DDDBDD;
            text-align:center;
            font-size:11px;">
            This is an automated email from the MOBILISE website contact form.
          </td>
        </tr>
      </table>`;

    MailApp.sendEmail({
      to: recipients,
      subject: subject,
      body:
        'Name: ' + name + '\n' +
        'Brand: ' + brand + '\n' +
        'Service: ' + service + '\n' +
        'Email: ' + email + '\n' +
        'Date: ' + (submissionDate || submittedAt.toLocaleString()),
      htmlBody: htmlBody,
      name: 'MOBILISE Website',
      replyTo: email
    });

    return response_({ success: true });
  } catch (error) {
    console.error(error);
    return response_({ success: false, message: error.message });
  }
}

// Run this function from the Apps Script editor to test email and Sheets.
function testDoPost() {
  const testEvent = {
    parameter: {
      Name: 'Test User',
      BrandName: 'MOBILISE Test',
      Service: 'Growth Marketing',
      Email: 'saran@mobilise.agency',
      Date: '17/08/2026, 08:00:00 pm'
    }
  };

  const result = doPost(testEvent);
  Logger.log(result.getContent());
}

function tableRow_(label, value) {
  return `
    <tr>
      <td style="border:1px solid #DDDBDD;background:#F5F5F5;font-weight:bold;width:35%;">
        ${escapeHtml_(label)}
      </td>
      <td style="border:1px solid #DDDBDD;">
        ${escapeHtml_(value)}
      </td>
    </tr>`;
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function response_(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## Google Sheet setup

The spreadsheet file can be named `MOBILISE contact form`. The worksheet tab must be named exactly:

```text
Sheet1
```

Use this header row, matching your existing sheet:

```text
Name | BrandName | Service | Email | Date
```

Copy the spreadsheet ID from its URL:

```text
https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit
```

Paste that value into `SPREADSHEET_ID` in the script.

## Deployment

1. Select **Deploy → New deployment → Web app**.
2. Set **Execute as** to **Me**.
3. Set access to **Anyone**.
4. Authorize email and spreadsheet access.
5. Copy the `/exec` URL into `scriptURL` in `contact/script.js`.
6. After future code changes, update the deployment with a new version.

## Testing from Apps Script

Do not select and run `doPost` directly because the event parameter only exists when the website sends a form submission.

To test from the Apps Script editor:

1. Select `testDoPost` from the function dropdown.
2. Click **Run**.
3. Approve the requested permissions if prompted.
4. Check the notification email and the `Sheet1` tab.
