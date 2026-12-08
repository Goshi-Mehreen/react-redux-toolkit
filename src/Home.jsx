import Product from "./Product";

import headphones from "./assets/headphones.png";
import watch from "./assets/watch1.png";

const Home = () => {
  const products = [
    {
      id: 1,
      title: "Wireless Headphones",
      image: headphones,
      price: 45,
      oldPrice: 60,
      rating: 4.5
    },
    {
      id: 2,
      title: "Smart Watch",
      image: watch,
      price: 35,
      oldPrice: 50,
      rating: 4.8
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {products.map((product) => (
        <Product key={product.id} {...product} />
      ))}
    </div>
  );
};

export default Home;