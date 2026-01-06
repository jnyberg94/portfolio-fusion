import { json } from '@sveltejs/kit';
import { changeSubscription } from '$lib/utils/kv'; // adjust path if needed

export async function POST({ request }) {
  try {
    const data = await request.json();
    console.log('data:', data)

    // Postmark may send a single event or an array of events
    const events = Array.isArray(data) ? data : [data];

    for (const event of events) {
      const { RecordType, Email } = event;

      if (!Email) continue;

      switch (RecordType) {
        case 'SubscriptionChange':
          if (event.SuppressSending) {
            await changeSubscription(Email, false);
          } else {
            await changeSubscription(Email, true);
          }
          break;

        case 'SpamComplaint':
        case 'HardBounce':
          await changeSubscription(Email, false);
          break;
      }
    }

    return json({ success: true });
  } catch (err) {
    console.error('Postmark webhook error:', err);
    return json({ success: false, error: err.message }, { status: 500 });
  }
}

/*
export async function POST({ request }) {
  try {
    const data = await request.json();
    console.log('data:', data);
    
    // Respond immediately
    const responsePromise = json({ success: true });
    
    // Process asynchronously (don't await)
    processWebhook(data).catch(err => {
      console.error('Background webhook processing error:', err);
    });
    
    return responsePromise;
  } catch (err) {
    console.error('Postmark webhook error:', err);
    return json({ success: false, error: err.message }, { status: 500 });
  }
}

async function processWebhook(data) {
  const events = Array.isArray(data) ? data : [data];
  for (const event of events) {
    const { RecordType, Email } = event;
    if (!Email) continue;
    
    switch (RecordType) {
      case 'SubscriptionChange':
        if (event.SuppressSending) {
          await changeSubscription(Email, false);
        } else {
          await changeSubscription(Email, true);
        }
        break;
      case 'SpamComplaint':
      case 'HardBounce':
        await changeSubscription(Email, false);
        break;
    }
  }
}
  */


