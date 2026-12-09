import nodemailer from 'nodemailer';

const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}[character]));

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message, service } = req.body || {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';
  const cleanService = typeof service === 'string' ? service.trim() : '';

  if (!cleanName || !cleanEmail || !cleanMessage) {
    return res.status(400).json({
      success: false,
      error: 'All fields are required: name, email, message',
    });
  }

  if (cleanName.length > 120 || cleanEmail.length > 254 || cleanMessage.length > 10000 ||
      cleanService.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ success: false, error: 'Please check your contact details and message.' });
  }

  const requiredVars = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'];
  const missingVars = requiredVars.filter((key) => !process.env[key]);
  if (missingVars.length) {
    console.error('Contact email configuration is missing:', missingVars.join(', '));
    return res.status(500).json({ success: false, error: 'Email service is not configured.' });
  }

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeMessage = escapeHtml(cleanMessage).replace(/\r?\n/g, '<br>');
  const safeService = escapeHtml(cleanService);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number.parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_EMAIL || process.env.SMTP_USER,
      replyTo: cleanEmail,
      subject: `Portfolio Contact: ${cleanName}`,
      text: [
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        cleanService ? `Service: ${cleanService}` : '',
        '',
        cleanMessage,
      ].filter(Boolean).join('\n'),
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563EB;">New Portfolio Contact</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
          ${safeService ? `<p><strong>Service:</strong> ${safeService}</p>` : ''}
          <p><strong>Message:</strong></p>
          <div style="background: #f8f9fa; padding: 16px; border-radius: 8px; margin-top: 8px;">${safeMessage}</div>
        </div>
      `,
    });

    return res.status(200).json({ success: true, message: "Message received! I'll get back to you soon." });
  } catch (error) {
    console.error('Contact function error:', error?.message || error);
    return res.status(500).json({ success: false, error: 'Failed to send message. Please try again later.' });
  }
}
