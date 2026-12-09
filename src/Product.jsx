
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux/slice";
import { useEffect } from "react";
import { fetchProducts } from "./redux/productsSlice";
import { Link } from "react-router-dom";

const Product = () => {
  const dispatch = useDispatch();

  const { items = [], status, error } = useSelector(
    (state) => state.products
  );

  const cartSelector = useSelector(
    (state) => state.cart.items
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (status === "loading") {
    return <p className="text-center py-10">Loading products...</p>;
  }

  if (status === "failed") {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (
    <section className="w-full min-h-screen bg-gray-50 py-10 px-5">

      <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
        Our Products
      </h2>

      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">

        {items.map((item) => {
          const oldPrice = (
            item.price / (1 - item.discountPercentage / 100)
          ).toFixed(2);

          const isAdded = cartSelector.some(
            (cartItem) => cartItem.id === item.id
          );

          return (
            <div
              key={item.id}
              className="w-full min-w-0 bg-white rounded-xl border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
            >

              {/* Product Image - Clickable */}
              <Link to={`/product/${item.id}`}>
                <div className="w-full h-60 shrink-0 bg-gray-100 p-5 flex items-center justify-center overflow-hidden cursor-pointer">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-full h-full object-contain hover:scale-105 transition duration-300"
                  />
                </div>
              </Link>

              {/* Product Details */}
              <div className="p-5 flex flex-col flex-1">

                {/* Product Title - Clickable */}
                <Link to={`/product/${item.id}`}>
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-2 min-h-14 hover:text-green-600 cursor-pointer">
                    {item.title}
                  </h3>
                </Link>

                {/* Price */}
                <div className="flex items-center flex-wrap gap-3 mt-3">
                  <span className="text-green-600 font-bold text-xl">
                    ${item.price}
                  </span>

                  <span className="text-gray-400 line-through text-sm">
                    ${oldPrice}
                  </span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex text-yellow-400 text-sm">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <i
                        key={star}
                        className={`fa-solid fa-star ${
                          star <= Math.round(item.rating)
                            ? ""
                            : "text-gray-300"
                        }`}
                      ></i>
                    ))}
                  </div>

                  <span className="text-gray-500 text-sm">
                    {item.rating}
                  </span>
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap gap-2 mt-auto pt-5">

                  {isAdded ? (
                    <button
                      disabled
                      className="flex-1 bg-green-700 text-white px-2 py-2.5 rounded-lg text-sm font-medium cursor-not-allowed"
                    >
                      <i className="fa-solid fa-check mr-1"></i>
                      Added to Cart
                    </button>
                  ) : (
                    <button
                      onClick={() => dispatch(addItem(item))}
                      className="flex-1 bg-green-600 text-white px-2 py-2.5 rounded-lg hover:bg-green-700 transition text-sm font-medium"
                    >
                      <i className="fa-solid fa-cart-shopping mr-1"></i>
                      Add Cart
                    </button>
                  )}

                  <button
                    onClick={() => dispatch(removeItem(item))}
                    className="flex-1 bg-red-500 text-white px-2 py-2.5 rounded-lg hover:bg-red-600 transition text-sm font-medium"
                  >
                    <i className="fa-solid fa-trash mr-1"></i>
                    Remove Cart
                  </button>

                </div>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default Product;
