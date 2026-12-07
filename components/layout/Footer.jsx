import Link from 'next/link';
import Icon from '@/components/common/Icon';
import Logo from '@/components/common/Logo';
import ContactMark from '@/components/common/ContactMark';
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

/** Footer with a call to action, site links, services and contact details. */
export default function Footer({ page = 'dev', links = [], switchTo, base = '' }) {
  const { headline, action, about, listTitle, anchor, items } = pages[page] ?? pages.dev;
  const { phone, phoneLabel, email, whatsapp } = site.contact;

  // Empty values in data/site.js are left out.
  const contacts = [
    email && { icon: 'mail', label: email, href: `mailto:${email}` },
    phone && { icon: 'call', label: phoneLabel, href: `tel:${phone}` },
    whatsapp && { icon: 'whatsapp', label: 'WhatsApp', href: `https://wa.me/${whatsapp}` },
    site.linkedin && { icon: 'linkedin', label: 'LinkedIn', href: site.linkedin },
    site.contact.github && { icon: 'github', label: 'GitHub', href: site.contact.github },
  ].filter(Boolean);
  const external = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {});

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-cta">
          <h2>{headline}</h2>
          <a className="btn primary" href={`${base}#contact`}>{action} <Icon name="arrow" /></a>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <a className="logo" href={`${base}#home`}><Logo /> {site.name}</a>
            <p>{about}</p>
            <ul className="footer-social">
              {contacts.map(({ icon, label, href }) => (
                <li key={icon}>
                  <a href={href} aria-label={label} title={label} {...external(href)}><ContactMark icon={icon} /></a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h3>Explore</h3>
            <ul>
              {links.map(({ id, label, href }) => <li key={id}><a href={href ?? `${base}#${id}`}>{label}</a></li>)}
              {switchTo && <li><Link href={switchTo.href} prefetch={false}>{switchTo.label} <Icon name="external" /></Link></li>}
            </ul>
          </nav>

          <div>
            <h3>{listTitle}</h3>
            <ul>{items.map((item) => <li key={item}><a href={`${base}${anchor}`}>{item}</a></li>)}</ul>
          </div>

          <div>
            <h3>Get in touch</h3>
            <ul className="footer-contact">
              {contacts.map(({ icon, label, href }) => (
                <li key={icon}><a href={href} {...external(href)}><ContactMark icon={icon} /><span>{label}</span></a></li>
              ))}
              <li><span className="footer-place"><Icon name="pin" /><span>Lahore, Pakistan · Working worldwide</span></span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <a href={base ? '#' : '#home'}>Back to top <Icon name="up" /></a>
        </div>
      </div>
    </footer>
  );
}
