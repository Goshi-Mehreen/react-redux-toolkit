
import Header from "./Header";
import Home from "./Home";
import { useDispatch } from "react-redux";
import { clearAllItem } from "./redux/slice";

function App() {
  const dispatch = useDispatch();
  return (
    <>
      <Header />

      <div className="flex justify-end px-8 mt-6">
        <button 
        onClick={()=> dispatch(clearAllItem())}
        className="bg-red-500 hover:bg-red-600 text-white font-semibold px-5 py-2.5 rounded-lg shadow-md transition duration-300 flex items-center gap-2">
          <i className="fa-solid fa-trash"></i>
          Clear Cart
        </button>
      </div>

      <Home />
    </>
  );
}

export default App;
