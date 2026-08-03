import { Clock } from 'lucide-react'

export default function PreorderBanner() {
  return (
    <div className="preorder-bar">
      <div className="container preorder-bar__inner">
        <Clock size={14} />
        <span>
          We bake <strong>strictly to pre-order</strong> — reserve your bread at least 24 hours ahead for fresh, made-to-order batches.
        </span>
      </div>
    </div>
  )
}
