import { useCart } from "../Context/CartContext";

export default function CartPage() {
  const { cart, increment, decrement, remove, clear, subtotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <h1 className="text-2xl font-bold text-gray-600">
          Your cart is empty 🛒
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-5xl px-4 py-8 mx-auto">
      <h1 className="mb-6 text-3xl font-bold">Your Cart</h1>

      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-4 border rounded-lg"
          >
            <div className="flex items-center gap-4">
              {item.imageURL && (
                <img
                  src={item.imageURL}
                  alt={item.title}
                  className="object-cover w-20 h-20 rounded"
                />
              )}
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="mt-1 font-bold">{item.price} EGP</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => decrement(item.id)}
                className="px-3 py-1 border rounded"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-8 text-center">{item.qty}</span>
              <button
                onClick={() => increment(item.id)}
                className="px-3 py-1 border rounded"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <div className="text-right">
              <button
                onClick={() => remove(item.id)}
                className="text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-8">
        <button
          onClick={clear}
          className="px-4 py-2 text-red-600 border border-red-600 rounded"
        >
          Clear Cart
        </button>
        <div className="text-xl font-bold">
          Subtotal: {subtotal.toFixed(2)} EGP
        </div>
      </div>
    </div>
  );
}
