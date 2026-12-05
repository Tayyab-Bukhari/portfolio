import Reveal from '@/components/effects/Reveal';
import Clock from '@/components/common/Clock';
import Section from '@/components/common/Section';
import Icon from '@/components/common/Icon';
import { home } from '@/data/home';

export default function About() {
  return (
    <Section id="about" icon="user" eyebrow="About me" title={<>Ideas in. <span className="grad">Apps out.</span></>}>
      <div className="bento">
        <Reveal as="article" className="card big">
          <h3>Who I am</h3>
          <p>
            I'm a dedicated and energetic mobile app developer who writes clean code in fast-paced environments.
            I've built apps for previous employers including e-commerce, delivery and note-taking apps.
          </p>
          <p>I like working in collaborative teams, solving problems proactively and learning continuously.</p>
          <p className="where"><Icon name="pin" /> Lahore, Pakistan <span>Local time <Clock timeZone="Asia/Karachi" /></span></p>
        </Reveal>
        <Reveal as="figure" className="photo about-photo" index={1}>
          <img src="/images/about-cutout.png" alt="Syed Tayyab Raza in a navy suit" width="726" height="1086" loading="lazy" />
        </Reveal>
        <Reveal as="article" className="card edu" index={2}>
          <h3><Icon name="graduation" /> Education</h3>
          <ol className="edu-list">
            {home.education.map(({ title, place, period }) => (
              <li key={title}>
                <p className="date">{period}</p>
                <b>{title}</b>
                <span>{place}</span>
              </li>
            ))}
          </ol>
          <p className="edu-cert"><Icon name="check" /> Certification: Android Development</p>
        </Reveal>
      </div>
    </Section>
  );
}
