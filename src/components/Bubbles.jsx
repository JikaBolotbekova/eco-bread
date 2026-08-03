// Ambient rising-bubble motif — echoes the fermentation bubbles in a sourdough crumb.
// Positions/sizes are fixed (not random) so server/client output stays consistent.
const CONFIG = [
  { left: '6%', size: 14, delay: '0s', duration: '16s', filled: false },
  { left: '16%', size: 8, delay: '3s', duration: '13s', filled: true },
  { left: '27%', size: 20, delay: '6s', duration: '18s', filled: false },
  { left: '41%', size: 10, delay: '1.5s', duration: '14s', filled: true },
  { left: '58%', size: 16, delay: '4.5s', duration: '17s', filled: false },
  { left: '71%', size: 9, delay: '8s', duration: '12s', filled: true },
  { left: '84%', size: 22, delay: '2s', duration: '19s', filled: false },
  { left: '93%', size: 11, delay: '5.5s', duration: '15s', filled: true },
]

export default function Bubbles({ dense = false }) {
  const list = dense ? [...CONFIG, ...CONFIG.map((b) => ({ ...b, left: `${(parseFloat(b.left) + 5) % 100}%` }))] : CONFIG
  return (
    <div className="bubbles" aria-hidden="true">
      {list.map((b, i) => (
        <span
          key={i}
          className={`bubble ${b.filled ? 'bubble--fill' : ''}`}
          style={{
            left: b.left,
            bottom: '-30px',
            width: b.size,
            height: b.size,
            animationDelay: b.delay,
            animationDuration: b.duration,
          }}
        />
      ))}
    </div>
  )
}
