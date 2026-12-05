import { Fragment } from 'react';
import Reveal from '@/components/effects/Reveal';
import Icon from '@/components/common/Icon';
import { home } from '@/data/home';

/** Logo tiles grouped by area. Sits beside the career timeline. */
export default function Toolbox() {
  return (
    <Reveal as="article" className="card toolbox" index={1}>
      <h3><Icon name="wrench" /> Toolbox</h3>
      <p className="toolbox-lead">What I build with, every day.</p>
      <div className="toolbox-groups">
        {home.toolbox.map(({ icon, title, wide, items }, group) => (
          <section key={title} className={`tool-group${wide ? ' wide-group' : ''}`}>
            <h4><Icon name={icon} /> {title}</h4>
            <ul>
              {items.map(({ sub, name, icon: logo, color }, index) => (
                <Fragment key={name}>
                  {sub && <li className="tool-sub">{sub}</li>}
                  <li className="tool" style={{ '--tc': color, '--n': group * 3 + index }}>
                    <span className="tool-ico"><Icon name={logo} size="22px" /></span>
                    <b>{name}</b>
                  </li>
                </Fragment>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Reveal>
  );
}
