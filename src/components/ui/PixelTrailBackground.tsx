'use client';

import PixelTrail from './PixelTrail';

export default function PixelTrailBackground() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <PixelTrail
        gridSize={37}
        trailSize={0.1}
        maxAge={250}
        interpolate={2.2}
        color="#5227FF"
        gooeyFilter={{ id: 'global-goo-filter', strength: 2 }}
      />
    </div>
  );
}
