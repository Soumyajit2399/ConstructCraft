import { Link } from "react-router-dom";
import useCartStore from "../store/cartStore";

function Cart() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 pt-28 px-6 pb-16">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold mb-10">
          Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white p-12 rounded-3xl shadow-lg text-center">
            <h2 className="text-3xl font-bold">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mt-3">
              Add construction materials from the marketplace.
            </p>

            <Link
              to="/marketplace"
              className="inline-block mt-6 bg-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-600 transition"
            >
              Shop Materials
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-5 rounded-2xl shadow flex justify-between items-center"
                >
                  <div>
                    <h2 className="text-xl font-bold">
                      {item.name}
                    </h2>

                    <p className="text-gray-500">
                      {item.category}
                    </p>

                    <p className="text-orange-500 font-bold mt-2">
                      ₹ {Number(item.price).toLocaleString()}
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(index)}
                    className="bg-red-500 text-white px-5 py-2 rounded-xl hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-lg h-fit">
              <h2 className="text-2xl font-bold mb-5">
                Order Summary
              </h2>

              <div className="flex justify-between border-b pb-3 mb-3">
                <span>Items</span>
                <span>{cart.length}</span>
              </div>

              <div className="flex justify-between border-b pb-3 mb-5">
                <span>Subtotal</span>
                <span>₹ {total.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-2xl font-bold">
                <span>Total</span>
                <span className="text-orange-500">
                  ₹ {total.toLocaleString()}
                </span>
              </div>

              <Link
                to="/checkout"
                className="block text-center mt-6 bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition"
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