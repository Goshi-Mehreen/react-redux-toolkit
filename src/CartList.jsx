
import { useDispatch, useSelector } from "react-redux";
import { removeItem } from "./redux/slice";
import { Link } from "react-router-dom";

const CartList = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <i className="fa-solid fa-cart-shopping text-6xl text-gray-300"></i>

        <h2 className="text-2xl font-bold text-gray-700 mt-5">
          Your Cart is Empty
        </h2>

        <p className="text-gray-500 mt-2">
          Add some products to your cart.
        </p>

        <Link
          to="/"
          className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-10 px-5">

      <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
        My Shopping Cart
      </h2>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Cart Products */}
        <div className="lg:col-span-2 space-y-5">

          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md p-5 flex flex-col sm:flex-row items-center gap-5"
            >

              <img
                src={item.thumbnail}
                alt={item.title}
                className="w-32 h-32 object-contain bg-gray-100 rounded-lg p-2"
              />

              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-lg font-bold text-gray-800">
                  {item.title}
                </h3>

                <p className="text-green-600 font-bold text-xl mt-3">
                  ${item.price}
                </p>

                <button
                  onClick={() => dispatch(removeItem(item))}
                  className="mt-4 text-red-500 hover:text-red-700 font-medium"
                >
                  <i className="fa-solid fa-trash mr-2"></i>
                  Remove
                </button>
              </div>

            </div>
          ))}

        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-md p-6 h-fit">

          <h3 className="text-xl font-bold text-gray-800 border-b pb-4">
            Order Summary
          </h3>

          <div className="flex justify-between mt-5 text-gray-600">
            <span>Total Items</span>
            <span>{cartItems.length}</span>
          </div>

          <div className="flex justify-between mt-4 text-gray-600">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <div className="border-t mt-5 pt-5 flex justify-between font-bold text-xl">
            <span>Total</span>
            <span className="text-green-600">
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          <button
            className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Proceed to Checkout
          </button>

        </div>

      </div>
    </section>
  );
};

export default CartList;
