import Tilt from '@/components/effects/Tilt';
import Section from '@/components/common/Section';
import Tags from '@/components/common/Tags';
import Icon from '@/components/common/Icon';
import { home } from '@/data/home';
import { site } from '@/data/site';
import CaseStack from './CaseStack';
import { mockups } from './Mockup';

const number = (value) => String(value).padStart(2, '0');

/** Phone preview with floating labels. Opens the store page when the project has one. */
function Preview({ title, mockup, shots, badges, link }) {
  const Frame = link ? 'a' : 'div';
  const props = link
    ? { href: link.url, target: '_blank', rel: 'noopener', 'data-cursor': 'Open', 'aria-label': `${title} on ${link.label}` }
    : { 'aria-hidden': true };

  return (
    <Frame className="visual" {...props}>
      <span className="halo" />
      <span className="orbit-line" />
      {shots ? (
        <div className="shots">
          {shots.map(({ src, alt }, index) => <img key={src} className={`shot s${index + 1}`} src={src} alt={link ? '' : alt} width="390" height="844" loading="lazy" />)}
        </div>
      ) : (
        <Tilt className="mini">{mockups[mockup]}</Tilt>
      )}
      {badges.map(({ icon, label }, index) => (
        <span key={label} className={`float depth f${index + 1}`}><Icon name={icon} /> {label}</span>
      ))}
    </Frame>
  );
}

/** Project cards that stack on top of each other while scrolling. */
export default function Projects() {
  const total = home.projects.length;

  return (
    <Section id="projects" icon="rocket" eyebrow="Selected work" title="Featured projects">
      <CaseStack>
        {home.projects.map(({ title, period, text, highlights, badges, tags, mockup, shots, colors, links }, index) => (
          <article
            key={title}
            className="card case"
            style={{ '--i': index, '--after': total - 1 - index, '--c1': colors[0], '--c2': colors[1] }}
          >
            <div className="info">
              <p className="count"><b>{number(index + 1)}</b> / {number(total)}</p>
              <p className="date">{period}</p>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul className="highlights">
                {highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Tags items={tags} />
              {links && (
                <div className="cta">
                  {links.map(({ label, icon, url }) => (
                    <a key={url} className="btn primary" href={url} target="_blank" rel="noopener">{icon && <Icon name={icon} />} {label} <Icon name="external" /></a>
                  ))}
                </div>
              )}
            </div>
            <Preview title={title} mockup={mockup} shots={shots} badges={badges} link={links?.[0]} />
            {/* Dims the card as others cover it. */}
            <i className="shade" aria-hidden="true" />
          </article>
        ))}
      </CaseStack>
      {site.contact.github && (
        <p className="more-work">
          There is more code on <a href={site.contact.github} target="_blank" rel="noopener"><Icon name="github" /> GitHub</a>.
        </p>
      )}
    </Section>
  );
}
