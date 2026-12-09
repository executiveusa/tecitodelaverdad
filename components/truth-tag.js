'use client';

// The signature move (score.md): a paper tea tag pinned in chapter III. Scroll
// tears its cover along the perforation and the truth printed inside shows.
// All motion is CSS reading the act's --sc-p (written by the engine on the
// pinned section), so the engine stays untouched. See experience.css, .tag.

// A perforation: a zigzag across the card at 38% of its height.
function zigzag(teeth = 14, y = 38, depth = 1.6) {
  const pts = [];
  for (let i = 0; i <= teeth; i++) {
    const x = (i / teeth) * 100;
    pts.push(`${x.toFixed(2)}% ${(i % 2 ? y + depth : y - depth).toFixed(2)}%`);
  }
  return pts;
}
const EDGE = zigzag();
// The cover below the perforation (what tears away) and the stub above it.
const COVER = `polygon(${EDGE.join(', ')}, 100% 100%, 0% 100%)`;
const STUB = `polygon(0% 0%, 100% 0%, ${[...EDGE].reverse().join(', ')})`;

export default function TruthTag({ truth, number, lang }) {
  const label = lang === 'en' ? 'Truth' : 'Verdad';
  return (
    <div className="tag" aria-live="polite">
      <div className="tag__string" aria-hidden="true" />
      <div className="tag__card">
        {/* Inside: the truth. Real text, readable to screen readers at all times. */}
        <div className="tag__inside">
          <p className="tag__truth">{truth}</p>
          <p className="tag__meta">TECITO · {label.toUpperCase()} {number}</p>
        </div>
        {/* The stub that stays on the string. */}
        <div className="tag__stub" style={{ clipPath: STUB }} aria-hidden="true">
          <span className="tag__hole" />
          <span className="tag__mark">TECITO<small>DE LA VERDAD</small></span>
        </div>
        {/* The cover that tears away. */}
        <div className="tag__cover" style={{ clipPath: COVER }} aria-hidden="true">
          <span className="tag__cover-label">{lang === 'en' ? 'Your truth is inside' : 'Tu verdad está adentro'}</span>
        </div>
      </div>
    </div>
  );
}
