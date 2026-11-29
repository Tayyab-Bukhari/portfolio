import Reveal from '@/components/effects/Reveal';
import Icon from './Icon';

/** Page section with a small label and a heading. `icon` is a name from Icon.jsx. */
export default function Section({ id, icon, eyebrow, title, children }) {
  return (
    <section id={id} className="wrap">
      <Reveal as="p" className="eyebrow">
        {icon && <span><Icon name={icon} /></span>}
        {eyebrow}
      </Reveal>
      <Reveal as="h2" index={1}>{title}</Reveal>
      {children}
    </section>
  );
}
