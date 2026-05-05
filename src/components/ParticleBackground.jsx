const particles = Array.from({ length: 54 }, (_, index) => ({
  id: index,
  x: `${(index * 37) % 100}%`,
  y: `${(index * 61) % 100}%`,
  size: `${2 + (index % 3)}px`,
  alpha: 0.24 + (index % 5) * 0.1,
  duration: `${5 + (index % 7)}s`,
  delay: `${-(index % 9)}s`,
  driftX: `${(index % 2 === 0 ? 1 : -1) * (12 + (index % 8) * 4)}px`,
  driftY: `${(index % 3 === 0 ? 1 : -1) * (14 + (index % 6) * 5)}px`,
}))

export default function ParticleBackground() {
  return (
    <div className="particle-field" aria-hidden="true">
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="particle"
          style={{
            '--x': particle.x,
            '--y': particle.y,
            '--size': particle.size,
            '--alpha': particle.alpha,
            '--duration': particle.duration,
            '--delay': particle.delay,
            '--drift-x': particle.driftX,
            '--drift-y': particle.driftY,
          }}
        />
      ))}
    </div>
  )
}
