// src/routes/click/+server.js
import { redirect, error } from '@sveltejs/kit';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';
import { google } from 'googleapis';
import { GOOGLE_SERVICE_ACCOUNT_JSON_BASE64 } from '$env/static/private';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];
const CLICKS_SHEET_ID = '1aBokAL02wJuQBU6ohqD7jZ1BYBr2E3q36pZhu6_9LSI';
const CLICKS_SHEET_NAME = 'Clicks';

export async function GET({ url, request }) {
  // 🔹 read ?code= from URL params instead of route params
  const code = url.searchParams.get('code');
  if (!code) throw error(400, 'Missing code parameter');

  // find markdown matching code (id or filename slug)
  const linksDir = join(process.cwd(), 'content/email-list-links');
  const files = readdirSync(linksDir).filter((f) => f.endsWith('.md'));
  let targetUrl = null;
  let linkTitle = null;
  let linkData = null;

  for (const file of files) {
    const raw = readFileSync(join(linksDir, file), 'utf8');
    const { data } = matter(raw);
    const slug = file.replace(/\.md$/, '');
    if (data?.id === code || slug === code) {
      targetUrl = data.link;
      linkTitle = data.title ?? 'Unknown';
      linkData = data;
      break;
    }
  }

  if (!targetUrl) throw error(404, 'Link not found');

  // await the sheets insertion (safe to ignore failure)
  await trackClickInSheets(code, targetUrl, linkTitle, linkData, request).catch((err) =>
    console.error('trackClickInSheets error:', err)
  );

  throw redirect(302, targetUrl);
}

async function trackClickInSheets(code, link, title, linkData, request) {
  try {
    const timestamp = new Date().toISOString();
    const campaign = linkData?.campaign ?? 'Unknown';

    const getHeader = (name) => {
      try {
        if (!request) return 'Unknown';
        if (typeof request.headers.get === 'function') return request.headers.get(name) ?? 'Unknown';
        if (typeof request.headers === 'object') {
          const k = Object.keys(request.headers).find((x) => x.toLowerCase() === name.toLowerCase());
          return (k && request.headers[k]) || 'Unknown';
        }
        return 'Unknown';
      } catch {
        return 'Unknown';
      }
    };

    const userAgent = getHeader('user-agent');
    const referer = getHeader('referer') || getHeader('referrer') || 'Direct';
    const ip = getHeader('x-forwarded-for') || getHeader('x-real-ip') || 'Unknown';

    const row = [
      timestamp,
      code ?? 'Unknown',
      title ?? 'Unknown',
      link ?? 'Unknown',
      campaign,
      referer,
      userAgent,
      ip
    ];

    const serviceAccount = JSON.parse(
      Buffer.from(GOOGLE_SERVICE_ACCOUNT_JSON_BASE64, 'base64').toString('utf8')
    );
    const auth = new google.auth.GoogleAuth({ credentials: serviceAccount, scopes: SCOPES });
    const sheets = google.sheets({ version: 'v4', auth });

    const sheetsPromise = sheets.spreadsheets.values.append({
      spreadsheetId: CLICKS_SHEET_ID,
      range: `${CLICKS_SHEET_NAME}!A1`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: { values: [row] }
    });

    const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('Sheets timeout')), 10000));
    await Promise.race([sheetsPromise, timeout]);
  } catch (err) {
    console.error('Failed to track click in sheets:', err);
    throw err;
  }
}
