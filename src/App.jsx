
import Header from "./Header";
import Home from "./Home";
import Cart from "./CartList";
import ProductDetail from "./DetailPage";
import { useDispatch } from "react-redux";
import { clearAllItem } from "./redux/slice";

import { Routes, Route } from "react-router-dom";

function App() {
  const dispatch = useDispatch();

  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <div className="flex justify-end px-8 mt-6">
                <button
                  onClick={() => dispatch(clearAllItem())}
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2.5 rounded-lg shadow-md transition duration-300 flex items-center gap-2"
                >
                  <i className="fa-solid fa-trash"></i>
                  Clear Cart
                </button>
              </div>

              <Home />
            </>
          }
        />

        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </>
  );
}

export default App;
