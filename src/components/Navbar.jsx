import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/95 backdrop-blur-lg border-b border-orange-500/20 shadow-xl">

      <div className="max-w-[1400px] mx-auto px-8 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="bg-orange-500 text-white font-black w-10 h-10 rounded-lg flex items-center justify-center shadow-lg">
            CC
          </div>

          <span className="text-orange-500 font-extrabold text-xl tracking-wide">
            ConstructCraft
          </span>
        </Link>

        {/* Navigation */}
        <div className="hidden xl:flex items-center gap-5 text-white font-semibold text-[15px]">

          <Link to="/" className="hover:text-orange-500 transition">
            Home
          </Link>

          <Link to="/builders" className="hover:text-orange-500 transition">
            Builders
          </Link>

          <Link to="/calculator" className="hover:text-orange-500 transition">
            Calculator
          </Link>

          <Link to="/marketplace" className="hover:text-orange-500 transition">
            Materials
          </Link>

          <Link to="/rates" className="hover:text-orange-500 transition">
            Rates
          </Link>

          <Link to="/dashboard" className="hover:text-orange-500 transition">
            Projects
          </Link>

          <Link to="/ai" className="hover:text-orange-500 transition">
            AI
          </Link>

          <Link to="/tracker" className="hover:text-orange-500 transition">
            Tracker
          </Link>

          <Link to="/contact" className="hover:text-orange-500 transition">
            Contact
          </Link>

          <Link to="/cart" className="hover:text-orange-500 transition">
            Cart
          </Link>

        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">

          <Link
            to="/login"
            className="
              border border-orange-500
              text-white
              px-4 py-2
              rounded-lg
              hover:bg-orange-500
              transition
              font-semibold
            "
          >
            Login
          </Link>

          <Link
            to="/admin-login"
            className="
              bg-blue-600
              text-white
              px-4 py-2
              rounded-lg
              hover:bg-blue-700
              transition
              font-semibold
            "
          >
            Admin
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;