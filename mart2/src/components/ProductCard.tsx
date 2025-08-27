import type { Product } from '../data/products'
import { useCart } from '../context/CartContext'

export default function ProductCard({ p }: { p: Product }) {
  const { add } = useCart()
  const blurb = p.description ?? p.lore ?? ''

  return (
    <div className="card overflow-hidden">
      <img src={p.image} className="h-40 w-full object-cover" />
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold">{p.name}</h3>
          <div className="font-bold text-orchid">${p.price}</div>
        </div>
        {blurb && (
          <p className="text-sm opacity-80 line-clamp-2">{blurb}</p>
        )}

        {/* badges are optional */}
        {p.badges?.length ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {p.badges.map(b => (
              <span key={b} className="px-2 py-0.5 rounded-full text-xs border border-white/15">
                {b}
              </span>
            ))}
          </div>
        ) : null}

        <button className="btn btn-primary w-full mt-3" onClick={() => add(p)}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}
