import { Link } from "react-router-dom";
import useCartStore from "../store/cartStore";

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#0F172A] pt-28 px-6 pb-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-extrabold text-white mb-10">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="bg-[#1E293B] border border-[#334155] p-12 rounded-3xl shadow-xl text-center">
            <h2 className="text-3xl font-bold text-white">
              Your cart is empty
            </h2>

            <Link
              to="/marketplace"
              className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-bold transition duration-300"
            >
              Shop Materials
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#1E293B] border border-[#334155] rounded-3xl p-6 shadow-lg hover:border-orange-500 transition-all duration-300 flex justify-between items-center"
                >
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      {item.name}
                    </h2>

                    <p className="text-orange-500 font-bold text-lg">
                      ₹{Number(item.price).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="w-10 h-10 bg-slate-700 text-white rounded-xl hover:bg-slate-600 transition"
                    >
                      -
                    </button>

                    <span className="font-bold text-xl text-white">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="w-10 h-10 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-[#1E293B] border border-[#334155] p-8 rounded-3xl shadow-xl h-fit sticky top-28">
              <h2 className="text-2xl font-bold text-white mb-6">
                Order Summary
              </h2>

              <div className="space-y-3 text-gray-300">
                <p className="flex justify-between">
                  <span>Items</span>
                  <span>{cart.length}</span>
                </p>

                <p className="flex justify-between">
                  <span>Total Quantity</span>
                  <span>
                    {cart.reduce(
                      (sum, item) => sum + item.quantity,
                      0
                    )}
                  </span>
                </p>
              </div>

              <div className="border-t border-slate-700 mt-6 pt-6">
                <h3 className="text-4xl font-bold text-orange-500">
                  ₹{total.toLocaleString()}
                </h3>
              </div>

              <Link
                to="/checkout"
                className="block text-center mt-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Proceed To Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;