import React, { useState } from 'react';

const email = 'kishanpatel486630@gmail.com';

async function prepareEmail(event, setStatus, setSending) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  setSending(true);
  setStatus('');
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(data.entries())),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Unable to send your message.');
    setStatus(result.message);
    form.reset();
  } catch (error) {
    setStatus(error.message || 'Unable to send your message. Please try again.');
  } finally {
    setSending(false);
  }
}

export default function ContactPage() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  return <div className="contact-layout">
    <aside>
      <h2>Let&rsquo;s talk</h2>
      <p>Have a product idea or a workflow you want to improve? Tell me what you have in mind.</p>
      <address><a href={'mailto:' + email}>{email}</a><br/>Vadodara, Gujarat, India</address>
    </aside>
    <form className="enquiry" onSubmit={(event) => prepareEmail(event, setStatus, setSending)}>
      <h2>Drop me a message</h2>
      <p>Tell me how I can help and I&rsquo;ll get back to you.</p>
      <label>Full Name<input required name="name" autoComplete="name" placeholder="Enter your full name"/></label>
      <label>Email<input required type="email" name="email" autoComplete="email" placeholder="Enter your email"/></label>
      <label>Service<select required name="service" defaultValue=""><option value="" disabled>Select a service</option>
        {['Brand Identity','UI/UX Design','Web Experience','Development'].map(service => <option key={service}>{service}</option>)}
      </select></label>
      <label>Message<textarea required name="message" rows="4" placeholder="Tell me about your project"/></label>
      <button className="cta" type="submit" disabled={sending}>
        <span>{sending ? 'Sending…' : 'Send Message'}</span><span aria-hidden="true">&rarr;</span>
      </button>
      <p className="enquiry-status" role="status" aria-live="polite">{status}</p>
    </form>
  </div>;
}
