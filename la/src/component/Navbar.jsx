import { ShoppingCart } from "lucide-react";

export default function Navbar({ setPage, cartCount }) {
  return (
    <nav className="w-full bg-gradient-to-r from-purple-700 via-purple-500 to-green-600 shadow-lg fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4 text-white">
        {/* Logo */}
        <h1
          className="text-3xl font-extrabold cursor-pointer text-yellow-300 drop-shadow-lg hover:text-yellow-400 transition-colors"
          onClick={() => setPage("home")}
        >
          FlowerShop
        </h1>

        {/* Menu */}
        <ul className="flex gap-8 font-semibold text-lg">
          <li
            className="cursor-pointer text-white hover:text-yellow-300 transition-colors"
            onClick={() => setPage("home")}
          >
            Home
          </li>
          <li
            className="cursor-pointer text-white hover:text-yellow-300 transition-colors"
            onClick={() => setPage("about")}
          >
            About
          </li>
          <li
            className="cursor-pointer text-white hover:text-yellow-300 transition-colors"
            onClick={() => setPage("blog")}
          >
            Blog
          </li>
          <li
            className="cursor-pointer text-white hover:text-yellow-300 transition-colors"
            onClick={() => setPage("contact")}
          >
            Contact
          </li>
        </ul>

        {/* Cart */}
        <div className="relative">
          <ShoppingCart className="w-7 h-7 cursor-pointer text-white hover:text-yellow-300 transition-colors" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-yellow-300 text-purple-800 text-xs font-bold px-2 rounded-full shadow-md">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
}
