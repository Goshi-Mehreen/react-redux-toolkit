
import { useParams, Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addItem } from "./redux/slice";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const products = useSelector(
    (state) => state.products.items
  );

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-700">
          Product Not Found
        </h2>
        <Link
          to="/"
          className="inline-block mt-5 bg-green-600 text-white px-6 py-3 rounded-lg"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const isAdded = cartItems.some(
    (item) => item.id === product.id
  );

  return (
    <section className="min-h-screen bg-gray-50 py-12 px-5">

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        <Link
          to="/"
          className="text-green-600 hover:text-green-700 font-medium"
        >
          <i className="fa-solid fa-arrow-left mr-2"></i>
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">

          {/* Product Image */}
          <div className="bg-gray-100 rounded-xl p-8 flex items-center justify-center">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-80 object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <span className="text-green-600 font-semibold uppercase text-sm">
              {product.category}
            </span>

            <h1 className="text-3xl font-bold text-gray-800 mt-3">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <span className="text-yellow-500">
                ⭐ {product.rating}
              </span>
              <span className="text-gray-500 text-sm">
                Product Rating
              </span>
            </div>

            {/* Price */}
            <div className="mt-6 flex items-center gap-4">
              <span className="text-3xl font-bold text-green-600">
                ${product.price}
              </span>

              <span className="text-gray-400 line-through">
                $
                {(
                  product.price /
                  (1 - product.discountPercentage / 100)
                ).toFixed(2)}
              </span>
            </div>

            <p className="text-gray-600 leading-7 mt-6">
              {product.description}
            </p>

            <p className="text-gray-500 mt-4">
              Discount: {product.discountPercentage}%
            </p>

            {/* Add to Cart */}
            <button
              disabled={isAdded}
              onClick={() => dispatch(addItem(product))}
              className={`mt-8 w-full md:w-64 px-6 py-3 rounded-lg text-white font-semibold transition ${
                isAdded
                  ? "bg-green-700 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {isAdded ? (
                <>
                  <i className="fa-solid fa-check mr-2"></i>
                  Added to Cart
                </>
              ) : (
                <>
                  <i className="fa-solid fa-cart-shopping mr-2"></i>
                  Add to Cart
                </>
              )}
            </button>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
