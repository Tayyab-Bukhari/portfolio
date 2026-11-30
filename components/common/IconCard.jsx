import Reveal from '@/components/effects/Reveal';
import Icon from './Icon';
import { brandPaths } from './brandPaths';

/** `icon` is a name from Icon.jsx. Brand logos sit on a tile in their own colours. */
export default function IconCard({ icon, title, text, index }) {
  return (
    <Reveal as="article" className="card" index={index}>
      {brandPaths[icon] || icon === 'wrench'
        ? <span className="ico logo-tile" data-icon={icon}><Icon name={icon} size="30px" /></span>
        : <span className="ico"><Icon name={icon} size="28px" /></span>}
      <h3>{title}</h3>
      <p>{text}</p>
    </Reveal>
  );
}
