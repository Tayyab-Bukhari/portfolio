import { brandPaths } from './brandPaths';
import { lineIcons } from './lineIcons';

/** True when `name` is a known icon, as opposed to plain text. */
export const isIcon = (name) => Object.hasOwn(brandPaths, name) || Object.hasOwn(lineIcons, name);

/** A brand logo or outline icon in the surrounding text colour. */
export default function Icon({ name, size = '1em' }) {
  const brand = brandPaths[name];
  const shared = { className: 'icon', viewBox: '0 0 24 24', width: size, height: size, 'aria-hidden': true, focusable: 'false' };

  if (brand) return <svg {...shared} fill="currentColor"><path d={brand} /></svg>;

  // The markup comes from our own lineIcons.js file, never from visitors.
  return (
    <svg
      {...shared}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      dangerouslySetInnerHTML={{ __html: lineIcons[name] || '' }}
    />
  );
}
