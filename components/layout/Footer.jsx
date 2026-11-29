import Link from 'next/link';
import Icon from '@/components/common/Icon';
import { home } from '@/data/home';
import { social } from '@/data/social';
import { site } from '@/data/site';

// What each page's footer says. `anchor` is the section its service list scrolls to.
const pages = {
  dev: {
    headline: 'Have an app in mind?',
    action: 'Start your project',
    about: 'Mobile apps for Android and IOS with React Native, Flutter, Kotlin and Java, from the first screen to store release.',
    listTitle: 'Services',
    anchor: '#services',
    items: home.services.slice(0, 6).map(({ title }) => title),
  },
  social: {
    headline: 'Ready to grow your business?',
    action: 'Get a free audit',
    about: 'Social media marketing and Uber Eats store management for businesses worldwide.',
    listTitle: 'Platforms',
    anchor: '#platforms',
    items: social.platforms.map(({ name }) => name),
  },
};

// LinkedIn's logo is not in the icon library, so its "in" mark is written as text.
const Mark = ({ icon }) => (icon === 'linkedin' ? <b className="icon in-mark" aria-hidden="true">in</b> : <Icon name={icon} />);

/** Footer with a call to action, site links, services and contact details. */
export default function Footer({ page = 'dev', links = [], switchTo }) {
  const { headline, action, about, listTitle, anchor, items } = pages[page] ?? pages.dev;
  const { phone, phoneLabel, email, whatsapp } = site.contact;

  // Empty values in data/site.js are left out.
  const contacts = [
    email && { icon: 'mail', label: email, href: `mailto:${email}` },
    phone && { icon: 'call', label: phoneLabel, href: `tel:${phone}` },
    whatsapp && { icon: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${whatsapp}` },
    site.linkedin && { icon: 'linkedin', label: 'LinkedIn', href: site.linkedin },
  ].filter(Boolean);
  const external = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {});

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cta">
          <h2>{headline}</h2>
          <a className="btn primary" href="#contact">{action} →</a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <a className="logo" href="#home"><span className="logo-mark">{site.initials}</span> {site.name}</a>
            <p>{about}</p>
            <ul className="footer-social">
              {contacts.map(({ icon, label, href }) => (
                <li key={icon}>
                  <a href={href} aria-label={label} title={label} {...external(href)}><Mark icon={icon} /></a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {links.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
              {switchTo && <li><Link href={switchTo.href} prefetch={false}>{switchTo.label} ↗</Link></li>}
            </ul>
          </nav>

          <div>
            <h3>{listTitle}</h3>
            <ul>{items.map((item) => <li key={item}><a href={anchor}>{item}</a></li>)}</ul>
          </div>

          <div>
            <h3>Get in touch</h3>
            <ul className="footer-contact">
              {contacts.map(({ icon, label, href }) => (
                <li key={icon}><a href={href} {...external(href)}><Mark icon={icon} /><span>{label}</span></a></li>
              ))}
              <li><span className="footer-place"><Icon name="pin" /><span>Lahore, Pakistan · Working worldwide</span></span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
