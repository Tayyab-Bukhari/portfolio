import MagneticLink from '@/components/effects/MagneticLink';
import ContactMark from './ContactMark';
import { site } from '@/data/site';

/** The site owner's contact details, followed by a lead-in to the form. Empty values in data/site.js are hidden. */
export default function ContactLinks() {
  const { phone, phoneLabel, email, whatsapp, github, playStore, cv } = site.contact;
  const details = [
    ['linkedin', 'LinkedIn', site.name, site.linkedin],
    ['call', 'Call me', phoneLabel, phone && `tel:${phone}`],
    ['whatsapp', 'WhatsApp me', phone === `+${whatsapp}` ? phoneLabel : `+${whatsapp}`, whatsapp && `https://wa.me/${whatsapp}`],
    ['github', 'GitHub', 'Tayyab-Bukhari', github],
    ['phone', 'Google Play', 'View my apps', playStore],
    ['book', 'My CV', 'Download', cv],
  ].filter(([, , , href]) => href);

  const external = (href) => (href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {});

  return (
    <>
      <div className="my-details">
        <h3>My contact details</h3>
        <p>
          Reach me, {site.name}, directly
          {email && <>: <a className="detail-email" href={`mailto:${email}`}>{email}</a></>}
        </p>
        <ul>
          {details.map(([icon, title, value, href]) => (
            <li key={title}>
              <MagneticLink className="detail" data-icon={icon} href={href} {...external(href)}>
                <span className="detail-icon"><ContactMark icon={icon} /></span>
                <span className="detail-text"><strong>{title}</strong><span>{value}</span></span>
              </MagneticLink>
            </li>
          ))}
        </ul>
      </div>
      {email && <p className="form-lead"><span>Or send me a message with your details</span></p>}
    </>
  );
}
