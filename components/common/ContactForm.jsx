'use client';

import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import CountrySelect from './CountrySelect';
import Icon from './Icon';
import Dropdown from './Dropdown';

// FormSubmit emails each submission to this address. The site needs no server of its own.
const endpoint = `https://formsubmit.co/ajax/${site.contact.email}`;

// Choices for "Best time to call", in the visitor's own time.
const callTimes = ['Any time', 'Morning (9 AM – 12 PM)', 'Afternoon (12 – 5 PM)', 'Evening (5 – 9 PM)'].map((value) => ({ value }));

/** Sends the visitor's message straight to the site owner's inbox. */
export default function ContactForm({ subject = 'Project enquiry', messageLabel = 'Project details', children }) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const [fallback, setFallback] = useState('');
  const [brief, setBrief] = useState('');
  const message = useRef(null);

  // The planner sends its brief here.
  useEffect(() => {
    const receive = (event) => { setStatus('idle'); setBrief(event.detail); };
    window.addEventListener('planner:brief', receive);
    return () => window.removeEventListener('planner:brief', receive);
  }, []);

  // Adds the brief below anything the visitor has already typed.
  useEffect(() => {
    const box = message.current;
    if (!brief || !box) return;
    if (!box.value.includes(brief)) box.value = [box.value.trim(), brief].filter(Boolean).join('\n\n');
    setBrief('');
  }, [brief, status]);

  const send = async (event) => {
    event.preventDefault();
    if (status === 'sending') return;

    // Every filled field becomes a row in the email.
    const fields = Object.fromEntries([...new FormData(event.currentTarget)].filter(([, value]) => value));
    const title = `${subject} from ${fields.name}`;

    // Used if sending fails, so the typed message is not lost.
    const body = Object.entries(fields).filter(([key]) => key !== '_honey').map(([key, value]) => `${key}: ${value}`);
    setFallback(`mailto:${site.contact.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body.join('\n'))}`);
    setStatus('sending');

    try {
      // Sent as ordinary form data. A JSON body would make the browser send a separate
      // "preflight" request first, which is one more thing that can fail on a poor network.
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new URLSearchParams({ ...fields, _subject: title, _template: 'table' }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      // FormSubmit reports success as the text "true".
      if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
      setStatus('sent');
    } catch (error) {
      // The reason (for example, that the form still needs activation) shows in the browser console.
      console.warn('Contact form:', error.name, error.message);
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="sent" role="status">
        <span aria-hidden="true"><Icon name="tick" /></span>
        <h3>Message sent</h3>
        <p>Thank you for getting in touch. I'll reply to your email soon.</p>
        <button className="btn ghost" type="button" onClick={() => setStatus('idle')}>Send another message</button>
      </div>
    );
  }

  return (
    <form id="form" onSubmit={send}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
      <label>
        WhatsApp number
        <input
          name="WhatsApp number"
          type="tel"
          required
          autoComplete="tel"
          placeholder="+92 300 1234567"
          pattern="\+?[0-9 \(\)\-]{7,20}"
          title="Enter your number with the country code, for example +92 300 1234567"
        />
      </label>
      <label>City<input name="City" required autoComplete="address-level2" maxLength={80} /></label>
      <CountrySelect />
      <Dropdown label="Best time to call (optional)" name="Best time to call" options={callTimes} placeholder="Select a time" required={false} />
      {children}
      <label className="full">{messageLabel}<textarea ref={message} name="message" rows={4} required /></label>
      {/* Hidden from people. Spam bots fill it in, and FormSubmit then discards the message. */}
      <input className="trap" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn primary full" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      {status === 'failed' && (
        <p className="full form-error" role="alert">
          Your message could not be sent. Please try again, or <a href={fallback}>send it from your email app</a>.
        </p>
      )}
    </form>
  );
}
