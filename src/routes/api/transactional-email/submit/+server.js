import { google } from 'googleapis'
import { json } from '@sveltejs/kit'
import { GOOGLE_SERVICE_ACCOUNT_JSON_BASE64 } from '$env/static/private'
import path from 'path'

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets']
const SHEET_ID = '1aBokAL02wJuQBU6ohqD7jZ1BYBr2E3q36pZhu6_9LSI'
const SHEET_NAME = 'Sheet1'

export async function POST({ request }) {
    const { name, email, figmaLink } = await request.json()

    if (!name || !email || !figmaLink) {
        return json({ error: 'Missing Fields' }, { status: 400 })
    }

    const serviceAccount = JSON.parse(
        Buffer.from(GOOGLE_SERVICE_ACCOUNT_JSON_BASE64, 'base64').toString('utf8')
    );

    const auth = new google.auth.GoogleAuth({
        credentials: serviceAccount,
        scopes: SCOPES
    })

    const sheets = google.sheets({ version: 'v4', auth })

    try {
        await sheets.spreadsheets.values.append({
            spreadsheetId: SHEET_ID,
            range: `${SHEET_NAME}!A1`,
            valueInputOption: 'RAW',
            insertDataOption: 'INSERT_ROWS',
            requestBody: {
                values: [[
                    new Date().toISOString(),
                    name,
                    email,
                    figmaLink,
                    'New'
                ]]
            }
        })

        return json({ success: true })

    } catch (error) {
        console.error(error)
        return json({ error: 'Failed to write to sheet' }, { status: 500 })
    }
}