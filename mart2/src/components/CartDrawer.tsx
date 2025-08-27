import { useCart } from '../context/CartContext'

export default function CartRoute() {
  const { items, change, remove, clear, total } = useCart()
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-display mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <p className="opacity-70">Your cart is empty.</p>
      ) : (
        <div className="grid gap-6">
          {items.map(ci => (
            <div className="card p-4 flex items-center gap-4" key={ci.product.id}>
              <img src={ci.product.image} alt="" className="w-24 h-24 object-cover rounded-xl" />
              <div className="flex-1">
                <div className="font-semibold">{ci.product.name}</div>
                <div className="text-sm opacity-70">${ci.product.price} • {ci.product.category}</div>
              </div>
              <div className="flex items-center gap-2">
                <input type="number" className="input w-20" value={ci.qty} min={1} onChange={e=>change(ci.product.id, Number(e.target.value) || 1)} />
                <button className="btn btn-outline" onClick={()=>remove(ci.product.id)}>Remove</button>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between">
            <button className="btn btn-outline" onClick={clear}>Clear</button>
            <div className="text-xl font-semibold">Total: ${total.toFixed(2)}</div>
          </div>
          <button className="btn btn-primary w-full md:w-auto">Checkout (stub)</button>
        </div>
      )}
    </div>
  )
}