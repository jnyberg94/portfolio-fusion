import { json } from '@sveltejs/kit';
import { getSubscribedList } from '$lib/utils/kv';
import { POSTMARK_API_KEY } from '$env/static/private'
import postmark from 'postmark';

const client = new postmark.ServerClient(POSTMARK_API_KEY);

function chunkArray(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

export async function POST({ request }) {
  try {
    const { subject, htmlBody, messageStream } = await request.json();

    // --- 1. Basic Input Validation ---
    if (!subject || !htmlBody) {
      return json({ message: 'Subject and htmlBody are required.' }, { status: 400 });
    }

    // --- 2. Fetch all users and filter for "hot" tagged subscribers ---
    const allSubscribers = await getSubscribedList();
    const hotSubscribers = allSubscribers.filter(subscriber =>
      subscriber.subscribed === true &&
      Array.isArray(subscriber.tag) &&
      subscriber.tag.includes('hot')
    );

    if (hotSubscribers.length === 0) {
      return json({ message: 'No "hot" tagged subscribers found to send to.' }, { status: 404 });
    }

    console.log(`Found ${hotSubscribers.length} "hot" tagged subscribers to send to.`);

    // --- 3. Prepare bulk email payload ---
    const messages = hotSubscribers.map(subscriber => ({
      'From': 'Kole Jain <kole@updates.kolejain.com>',
      'To': subscriber.email,
      'Subject': subject,
      'HtmlBody': htmlBody,
      'MessageStream': messageStream || 'broadcast',
    }));

    // --- 4. Batch messages into groups of 500 ---
    const batches = chunkArray(messages, 500);
    console.log(`Sending ${messages.length} emails in ${batches.length} batch(es)...`);

    // --- 5. Send all batches ---
    const batchPromises = batches.map((batch, index) => {
      console.log(`Sending batch ${index + 1}/${batches.length} with ${batch.length} emails...`);
      return client.sendEmailBatch(batch);
    });

    const batchResults = await Promise.allSettled(batchPromises);

    // --- 6. Process results and return a response ---
    const failedBatches = batchResults.filter(result => result.status === 'rejected');

    if (failedBatches.length > 0) {
      console.error(`${failedBatches.length} batch(es) failed completely:`, failedBatches.map(f => f.reason));
      return json({
        message: `Error: ${failedBatches.length} of ${batches.length} batches failed to send.`,
      }, { status: 500 });
    }

    // Check for individual email failures within successful batches
    const allResults = batchResults.flatMap(result => result.value);
    const failedSends = allResults.filter(r => r.ErrorCode !== 0);

    if (failedSends.length > 0) {
      console.error(`${failedSends.length} individual emails failed to send:`, failedSends);
      return json({
        message: `Completed, but ${failedSends.length} of ${messages.length} emails failed to send.`,
        failedEmails: failedSends.map(f => ({ email: f.To, error: f.Message })),
      }, { status: 207 }); // 207 Multi-Status for partial success
    }

    console.log('All emails sent successfully!');
    return json({
      message: 'Broadcast sent successfully!',
      totalRecipients: hotSubscribers.length,
      batches: batches.length,
    }, { status: 200 });

  } catch (error) {
    console.error('An unexpected error occurred:', error);
    return json({ message: 'An internal server error occurred.' }, { status: 500 });
  }
}