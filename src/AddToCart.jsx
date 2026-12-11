import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
const AddToCart = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  console.log(cartSelector.length);
  return (
    <>
      {/* Search & Cart */}
      <div className="flex items-center gap-6">
        {/* Search */}
        <button className="text-xl text-gray-700 hover:text-green-600">
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>

        {/* Cart */}
        <Link to="/cart" className="relative cursor-pointer">
          <i className="fa-solid fa-cart-shopping text-2xl text-gray-700 hover:text-green-600"></i>

          <span className="absolute -top-2 -right-3 bg-green-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
            {cartSelector.length ? cartSelector.length : 0}
          </span>
        </Link>
      </div>
    </>
  );
};

export default AddToCart;
