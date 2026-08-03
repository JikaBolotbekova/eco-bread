export default function Stamp({ light = false, children }) {
  return <span className={`stamp ${light ? 'stamp--light' : ''}`}>{children}</span>
}
