/*
// src/lib/server/trackClickInSheets.js
import { google } from 'googleapis';
import { GOOGLE_SERVICE_ACCOUNT_JSON_BASE64 } from '$env/static/private';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
const CLICKS_SHEET_ID = '1aBokAL02wJuQBU6ohqD7jZ1BYBr2E3q36pZhu6_9LSI';
const CLICKS_SHEET_NAME = 'Clicks';

function safeGetHeader(req, name) {
  try {
    if (!req) return 'Unknown';
    if (req.headers && typeof req.headers.get === 'function') {
      return req.headers.get(name) ?? 'Unknown';
    }
    if (req.headers && typeof req.headers === 'object') {
      const key = Object.keys(req.headers).find(k => k.toLowerCase() === name.toLowerCase());
      if (key) return req.headers[key] ?? 'Unknown';
    }
    return 'Unknown';
  } catch {
    return 'Unknown';
  }
}

function safeStringify(obj, maxLen = 1000) {
  try {
    const s = typeof obj === 'string' ? obj : JSON.stringify(obj);
    if (s.length > maxLen) return s.slice(0, maxLen - 3) + '...';
    return s;
  } catch {
    return 'unserializable';
  }
}

export async function trackClickInSheets({ code, link, title, linkData, request }) {
  try {
    // extract primitives
    const timestamp = new Date().toISOString();
    const safeCode = code ?? 'Unknown';
    const safeLink = link ?? 'Unknown';
    const safeTitle = title ?? (linkData?.title ?? 'Unknown');
    const campaign = linkData?.campaign ?? 'Unknown';

    const userAgent = safeGetHeader(request, 'user-agent');
    // referer can sometimes be spelled referrer in some environments
    const referer = safeGetHeader(request, 'referer') || safeGetHeader(request, 'referrer') || 'Direct';
    const ip = safeGetHeader(request, 'x-forwarded-for') || safeGetHeader(request, 'x-real-ip') || 'Unknown';

    // If you want to include a small debug object, stringify only a few fields
    const debug = safeStringify({
      params: { code },
      maybeLinkData: { campaign: linkData?.campaign, id: linkData?.id }
    }, 500);

    const row = [
      timestamp,       // A - timestamp
      safeCode,        // B - code (string)
      safeTitle,       // C - link title
      safeLink,        // D - destination url
      campaign,        // E - campaign
      referer,         // F - referer
      userAgent,       // G - user agent
      ip,              // H - ip
      debug            // I - small debug blob (string)
    ];

    // google auth
    const serviceAccount = JSON.parse(
      Buffer.from(GOOGLE_SERVICE_ACCOUNT_JSON_BASE64, 'base64').toString('utf8')
    );

    const auth = new google.auth.GoogleAuth({
      credentials: serviceAccount,
      scopes: SCOPES
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Optional: log the row you're about to send (for debugging)
    console.log('Appending row to Sheets:', row);

    // Add timeout to prevent hanging requests
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Google Sheets API timeout')), 10000); // 10 second timeout
    });

    const sheetsPromise = sheets.spreadsheets.values.append({
      spreadsheetId: CLICKS_SHEET_ID,
      range: `${CLICKS_SHEET_NAME}!A1`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: { values: [row] }
    });

    await Promise.race([sheetsPromise, timeoutPromise]);

  } catch (err) {
    console.error('Failed to track click in sheets:', err);
    // Don't throw the error - we don't want to break the redirect
  }
}
  */
