import AddToCart from "./AddToCart";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-md px-6 md:px-16 py-4 flex items-center justify-between">
      {/* Logo */}
      <h2 className="text-2xl font-bold text-gray-900">
        Shop<span className="text-green-600">Ease.</span>
      </h2>

      {/* Navigation */}
      <nav className="hidden md:flex items-center gap-8">
        <a href="/" className="text-gray-700 hover:text-green-600 transition">
          Home
        </a>

        <a
          href="/products"
          className="text-gray-700 hover:text-green-600 transition"
        >
          Products
        </a>

        <a
          href="/about"
          className="text-gray-700 hover:text-green-600 transition"
        >
          About
        </a>

        <a
          href="/contact"
          className="text-gray-700 hover:text-green-600 transition"
        >
          Contact
        </a>
      </nav>
      <AddToCart/>
    </header>
  );
};

export default Header;
