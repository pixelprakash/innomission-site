import React from 'react';

/* Sends the contact forms through Web3Forms, which emails each message to the
   address the access key is registered to. The key is meant to be public. */
const ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = 'f0edc3da-57c0-42f0-908a-294c10db7915';

/* true only when Web3Forms confirms it accepted the message */
export async function sendInquiry(fields) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: ACCESS_KEY, from_name: 'InnoMission website', ...fields }),
      signal: controller.signal,
    });
    const data = await res.json();
    return res.ok && data.success === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/* hidden from people; only bots tick it, and Web3Forms then drops the message */
export const Honeypot = () => (
  <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
);
