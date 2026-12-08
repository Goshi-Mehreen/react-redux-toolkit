
import { useDispatch } from "react-redux";
import { addItem, removeItem } from "./redux/slice";

const Product = ({ image, title, price, oldPrice, rating }) => {
  const dispatch = useDispatch();

  const product = { image, title, price, oldPrice, rating };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">

      {/* Product Image */}
      <div className="h-56 bg-gray-100 flex items-center justify-center p-4">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain hover:scale-105 transition duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-4">

        <h3 className="text-lg font-semibold text-gray-800">
          {title}
        </h3>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-green-600 font-bold text-lg">
            ${price}
          </span>
          <span className="text-gray-400 line-through text-sm">
            ${oldPrice}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2 text-yellow-500">
          <i className="fa-solid fa-star"></i>
          <span className="text-gray-600 text-sm">{rating}</span>
        </div>

        {/* Buttons */}
        <div className="flex flex-row gap-2 mt-4">

          <button
            onClick={() => dispatch(addItem(product))}
            className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition text-sm"
          >
            <i className="fa-solid fa-cart-shopping mr-1"></i>
            Add Cart
          </button>

          <button 
          onClick={() => dispatch(removeItem(product))}
            className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition text-sm"
          >
            <i className="fa-solid fa-trash mr-1"></i>
            Remove Cart
          </button>

        </div>

      </div>
    </div>
  );
};

export default Product;
