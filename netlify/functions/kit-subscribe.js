const KIT_FORM_ID = '10348265';
const KIT_API_URL = 'https://api.kit.com/v4';

function jsonResponse(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  };
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return jsonResponse(405, { error: 'Method not allowed.' });
  }

  const apiKey = process.env.KIT_API_KEY;
  if (!apiKey) {
    console.error('Kit signup is not configured: KIT_API_KEY is missing.');
    return jsonResponse(500, { error: 'Subscriptions are temporarily unavailable. Please try again later.' });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return jsonResponse(400, { error: 'Please enter a valid email address.' });
  }

  const email = payload && typeof payload.email === 'string' ? payload.email.trim() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse(400, { error: 'Please enter a valid email address.' });
  }

  const headers = {
    'Content-Type': 'application/json',
    'X-Kit-Api-Key': apiKey,
  };

  try {
    const createResponse = await fetch(`${KIT_API_URL}/subscribers`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email_address: email }),
    });

    if (!createResponse.ok) {
      console.error(`Kit subscriber creation failed with status ${createResponse.status}.`);
      return jsonResponse(502, { error: 'Your subscription could not be completed. Please try again later.' });
    }

    const formResponse = await fetch(`${KIT_API_URL}/forms/${KIT_FORM_ID}/subscribers`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email_address: email }),
    });

    if (!formResponse.ok) {
      console.error(`Kit form subscription failed with status ${formResponse.status}.`);
      return jsonResponse(502, { error: 'Your subscription could not be completed. Please try again later.' });
    }

    return jsonResponse(200, { success: true });
  } catch (error) {
    console.error('Kit subscription request failed.', error);
    return jsonResponse(502, { error: 'Your subscription could not be completed. Please try again later.' });
  }
};
