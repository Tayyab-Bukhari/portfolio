import { brandPaths } from './brandPaths';

// Simple outline icons for subjects that have no brand logo.
const linePaths = {
  user: 'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z M4 21c0-4.4 3.6-6.5 8-6.5s8 2.1 8 6.5',
  phone: 'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M10.5 18.5h3',
  rocket: 'M12 15l-3-3c1.5-5 5-8.5 11-9-.5 6-4 9.5-9 11z M9 12H5l3-4h3.5 M12 15v4l4-3v-3.5 M7 15c-2 .5-3 2.5-3 5 2.5 0 4.5-1 5-3',
  briefcase: 'M3 8h18v12H3z M9 8V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3 M3 13h18',
  camera: 'M3 7h4l2-3h6l2 3h4v13H3z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  route: 'M6 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M8.5 18.5H16a3.25 3.25 0 0 0 0-6.5H8a3.25 3.25 0 0 1 0-6.5h7.5',
  share: 'M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M8.7 10.6l6.6-4.1 M8.7 13.4l6.6 4.1',
  store: 'M4 10v11h16V10 M3 10l2-6h14l2 6a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z M10 21v-6h4v6',
  bag: 'M5 8h14l1 13H4z M9 10V6a3 3 0 0 1 6 0v4',
  trend: 'M3 17l6-6 4 4 8-8 M15 7h6v6',
  book: 'M4 4h5a3 3 0 0 1 3 3v13a3 3 0 0 0-3-2H4z M20 4h-5a3 3 0 0 0-3 3v13a3 3 0 0 1 3-2h5z',
  package: 'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
  check: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M7.5 12.5l3 3 6-6.5',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M9.2 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5 M12 17.8v.2',
  mail: 'M3 5h18v14H3z M3 6l9 7 9-7',
  call: 'M6 3h3.5l1.5 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 1.5V18a3 3 0 0 1-3 3C9.7 21 3 14.3 3 6a3 3 0 0 1 3-3z',
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 0 2.6l.6.6a1.8 1.8 0 0 0 2.6 0l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.5-.5-.5-2.5z',
  pin: 'M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  graduation: 'M2 9l10-5 10 5-10 5z M6 11.5V16c3.5 3 8.5 3 12 0v-4.5 M22 9v6',
  chat: 'M4 5h16v11H9l-5 4z',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4',
  home: 'M3 11l9-8 9 8 M5 9.5V21h14V9.5 M10 21v-6h4v6',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21c0-4 3-6 7-6s7 2 7 6 M16 3.5a4 4 0 0 1 0 7.5 M18 15c2.5.7 4 2.8 4 6',
  layers: 'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5',
  truck: 'M2 6h12v11H2z M14 10h4l4 4v3h-8 M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M18 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  calendar: 'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4',
  chart: 'M4 4v16h16 M8 16v-5 M12 16V8 M16 16v-3',
  cpu: 'M6 6h12v12H6z M10 10h4v4h-4z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4',
  battery: 'M3 8h15v8H3z M21 11v2 M6 11v2 M9 11v2 M12 11v2',
};

/** True when `name` is one of the drawn icons, as opposed to plain text or an emoji. */
export const isIcon = (name) => Object.hasOwn(brandPaths, name) || Object.hasOwn(linePaths, name);

/** A brand logo or outline icon in the surrounding text colour. */
export default function Icon({ name, size = '1em' }) {
  const brand = brandPaths[name];
  const style = brand
    ? { fill: 'currentColor' }
    : { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

  return (
    <svg className="icon" viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false" {...style}>
      <path d={brand || linePaths[name]} />
    </svg>
  );
}
