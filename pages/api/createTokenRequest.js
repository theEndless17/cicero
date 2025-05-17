import * as Ably from 'ably';

export default async function handler(req, res) {
  try {
    const client = new Ably.Rest(process.env.ABLY_API_KEY);

    const tokenRequest = await client.auth.createTokenRequest({
      clientId: 'user-' + Math.floor(Math.random() * 1000),
    });

    res.status(200).json(tokenRequest);
  } catch (err) {
    console.error('Ably token request error:', err);
    res.status(500).json({ error: 'Token generation failed' });
  }
}


