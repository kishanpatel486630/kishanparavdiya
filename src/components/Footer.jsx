import React from 'react';
import '../styles/footer.css';

const contactUrl = '/contact/';
const links = [
  ['Home', '/', '\u2302'],
  ['Services', '/#services', '\u2699'],
  ['About', '/#about', '\u24d8'],
  ['Contact', contactUrl, '\u2709'],
];
const socials = [
  { label: 'Behance', href: 'https://www.behance.net/search/projects/LeadSystem%20CRM', description: 'Find LeadSystem CRM on Behance', mark: 'Bē' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kishan-parvadiya-593120268/', mark: 'in' },
  { label: 'GitHub', href: 'https://github.com/kishanpatel486630' },
];

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="growth-services__glow" aria-hidden="true" />
      <h2>Ready to start<br />something great?</h2>
      <a className="footer-contact" href={contactUrl}>
        <span>Get In Touch</span><span aria-hidden="true">&rarr;</span>
      </a>
      <nav className="footer-links" aria-label="Footer navigation">
        {links.map(([label, href, icon]) => (
          <a key={label} href={href}>
            <span className="footer-icon" aria-hidden="true">{icon}</span>
            <span>{label}</span>
          </a>
        ))}
      </nav>
      <div className="footer-credit">
        <span>&copy; {new Date().getFullYear()} Kishan Parvadiya</span>
        <ul className="footer-socials" aria-label="Social profiles">
          {socials.map(({ label, href, description, mark }) => (
            <li key={label}>
              <a href={href} aria-label={description ?? label}>
                {mark ? <span aria-hidden="true">{mark}</span> : (
                  <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
                    <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38l-.01-1.49c-2.23.48-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.81.06 1.23.83 1.23.83.71 1.22 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.13 0 0 .67-.22 2.2.82a7.63 7.63 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.11.16 1.93.08 2.13.52.56.83 1.28.83 2.15 0 3.08-1.87 3.76-3.66 3.96.29.25.54.74.54 1.49l-.01 2.19c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                  </svg>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
