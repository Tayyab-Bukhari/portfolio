import Icon, { isIcon } from '@/components/common/Icon';

// What drifts across each page: logo names from Icon.jsx, or short text symbols.
const scenes = {
  dev: ['react', '</>', 'flutter', '{ }', 'android', '=>', 'apple', '( )', 'firebase', ';', 'dart', '[ ]'],
  social: ['instagram', 'heart', 'facebook', 'sparkles', 'youtube', '#', 'x', '@', 'ubereats', 'star', 'instagram', 'like'],
};

// Fixed pseudo-random spread, so the server and the browser draw the same picture.
const spread = (index, step, range) => (index * step) % range;

const many = (count) => Array.from({ length: count }, (_, index) => index);

/** Decorative moving background. It sits behind the content and ignores the mouse. */
export default function BackgroundFX({ scene }) {
  if (!scenes[scene]) return null;

  return (
    <div className={`bgfx bgfx-${scene}`} aria-hidden="true">
      {scenes[scene].map((item, index) => (
        <span
          key={index}
          className="drifter"
          style={{
            left: `${spread(index, 8.3, 100) + 2}%`,
            '--size': `${22 + spread(index, 13, 26)}px`,
            '--time': `${18 + spread(index, 7, 17)}s`,
            '--delay': `${-spread(index, 11, 31)}s`,
            '--sway': `${(index % 2 ? 1 : -1) * (30 + spread(index, 23, 60))}px`,
          }}
        >
          <b>{isIcon(item) ? <Icon name={item} /> : item}</b>
        </span>
      ))}

      {/* Streaks of light crossing the sky. */}
      {many(3).map((index) => (
        <i
          key={index}
          className="comet"
          style={{
            left: `${20 + spread(index, 29, 80)}%`,
            top: `${spread(index, 17, 45)}%`,
            '--time': `${7 + spread(index, 3, 8)}s`,
            '--delay': `${index * 1.9}s`,
          }}
        />
      ))}

      {many(14).map((index) => (
        <i
          key={index}
          className="twinkle"
          style={{
            left: `${spread(index, 37, 100)}%`,
            top: `${spread(index, 61, 100)}%`,
            '--time': `${2.5 + spread(index, 7, 30) / 10}s`,
            '--delay': `${-spread(index, 13, 50) / 10}s`,
          }}
        />
      ))}

      {scene === 'dev' && <div className="horizon" />}
      {scene === 'social' && many(4).map((index) => <i key={index} className="pulse-ring" style={{ '--delay': `${index * -3}s` }} />)}
    </div>
  );
}
