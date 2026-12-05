import Reveal from '@/components/effects/Reveal';
import Clock from '@/components/common/Clock';
import Section from '@/components/common/Section';
import Icon from '@/components/common/Icon';
import { home } from '@/data/home';

export default function About() {
  return (
    <Section id="about" icon="user" eyebrow="About me" title="Apps people enjoy using">
      <div className="bento">
        <Reveal as="article" className="card big">
          <h3>Who I am</h3>
          <p>
            I'm a dedicated and energetic mobile app developer who writes clean code in fast-paced environments.
            I've built apps for previous employers including e-commerce, delivery and note-taking apps.
          </p>
          <p>I like working in collaborative teams, solving problems proactively and learning continuously.</p>
        </Reveal>
        <Reveal as="figure" className="photo about-photo" index={1}>
          <img src="/images/about-cutout.png" alt="Syed Tayyab Raza in a navy suit" width="726" height="1086" loading="lazy" />
        </Reveal>
        <Reveal as="article" className="card" index={2}>
          <span className="ico"><Icon name="pin" size="28px" /></span>
          <h3>Lahore, Pakistan</h3>
          <p>Local time <Clock timeZone="Asia/Karachi" /></p>
        </Reveal>
        <Reveal as="article" className="card" index={3}>
          <span className="ico"><Icon name="graduation" size="28px" /></span>
          <h3>Education</h3>
          <p>BS Computer Science, Government College University, Faisalabad</p>
          <p>Certification: Android Development</p>
        </Reveal>
        <Reveal as="article" className="card wide toolbox" index={4}>
          <h3><Icon name="wrench" /> Toolbox</h3>
          <p className="toolbox-lead">What I build with, every day.</p>
          <div className="toolbox-groups">
            {home.toolbox.map(({ icon, title, wide, items }, group) => (
              <section key={title} className={`tool-group${wide ? ' wide-group' : ''}`}>
                <h4><Icon name={icon} /> {title}</h4>
                <ul>
                  {items.map(({ name, icon: logo, color }, index) => (
                    <li key={name} className="tool" style={{ '--tc': color, '--n': group * 3 + index }}>
                      <span className="tool-ico"><Icon name={logo} size="22px" /></span>
                      <b>{name}</b>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
