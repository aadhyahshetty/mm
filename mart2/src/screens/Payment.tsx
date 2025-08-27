import { useCart } from '../context/CartContext'

export default function Payment(){
  const { total } = useCart()
  return (
    <div className="max-w-md mx-auto px-4 py-10">
      <h1 className="font-display text-3xl mb-4">Payment</h1>
      <p className="opacity-80 mb-6">Gateway integration stub. Amount: <span className="font-semibold">${total.toFixed(2)}</span></p>
      <div className="card p-4 grid gap-3">
        <input className="input" placeholder="Cardholder Name" />
        <input className="input" placeholder="Card Number" />
        <div className="flex gap-2">
          <input className="input w-1/2" placeholder="MM/YY" />
          <input className="input w-1/2" placeholder="CVC" />
        </div>
        <button className="btn btn-primary">Pay (demo)</button>
      </div>
      <p className="text-xs opacity-60 mt-3">We can swap this with Stripe or Razorpay components.</p>
    </div>
  )
}