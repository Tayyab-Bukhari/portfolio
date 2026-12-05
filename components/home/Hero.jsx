import MagneticLink from '@/components/effects/MagneticLink';
import Reveal from '@/components/effects/Reveal';
import TypingRoles from '@/components/effects/TypingRoles';
import Stats from '@/components/common/Stats';
import Icon from '@/components/common/Icon';
import PhoneDemo from './PhoneDemo';
import { home } from '@/data/home';
import { site } from '@/data/site';

const platforms = [['react', 'React Native'], ['flutter', 'Flutter'], ['android', 'Android'], ['apple', 'IOS']];

export default function Hero() {
  return (
    <section id="home" className="hero wrap">
      <div className="hero-text">
        <Reveal as="p" className="badge"><i /> Available for freelance projects</Reveal>
        <Reveal as="h1" index={1}>Syed Tayyab <span className="grad">Raza</span></Reveal>
        <Reveal index={2}><TypingRoles roles={home.roles} /></Reveal>
        <Reveal as="p" className="lead" index={3}>
          Mobile Application Developer at Preesoft, based in Lahore. I design and build user-friendly Android
          and IOS apps with React Native, Flutter, Kotlin and Java, from the first screen to store release.
        </Reveal>
        <Reveal className="cta" index={4}>
          <MagneticLink className="btn primary" href="#contact">Hire me</MagneticLink>
          <MagneticLink className="btn ghost" href="#projects">View my work</MagneticLink>
          {site.contact.github && (
            <MagneticLink className="btn ghost" href={site.contact.github} target="_blank" rel="noopener">
              <Icon name="github" /> GitHub
            </MagneticLink>
          )}
        </Reveal>
        <Stats items={home.stats} />
      </div>

      <Reveal className="hero-visual" index={1}>
        <div className="orbit" aria-hidden="true" />
        <PhoneDemo />
        {platforms.map(([icon, label], index) => (
          <span key={label} className={`chip c${index + 1}`} data-icon={icon}><Icon name={icon} size="18px" /> {label}</span>
        ))}
      </Reveal>
    </section>
  );
}
