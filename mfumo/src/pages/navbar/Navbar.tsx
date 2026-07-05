import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
  { name: "Home", path: "/" },
  { name: "Menu", path: "/menu" },
  { name: "About", path: "/about" },
  { name: "Gallery", path: "/gallery" },
  { name: "Reservations", path: "/reservations" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-md py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            className={`text-3xl font-serif font-bold transition-colors duration-300 ${
              scrolled ? "text-gray-900" : "text-white"
            }`}
          >
            Mfumo
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative group text-[15px] font-medium transition-colors duration-300 ${
                  scrolled
                    ? "text-gray-800 hover:text-amber-600"
                    : "text-white hover:text-amber-300"
                }`}
              >
                {link.name}

                <span className="absolute left-1/2 bottom-[-6px] h-[2px] w-0 bg-amber-500 transition-all duration-300 group-hover:left-0 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <button className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg">
              Reserve Table
            </button>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden transition-colors ${
              scrolled ? "text-gray-900" : "text-white"
            }`}
          >
            <Menu size={30} />
          </button>
        </div>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 z-40 ${
          mobileOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Menu */}
      <aside
        className={`fixed top-0 right-0 h-screen w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-serif font-bold">
            Savory
          </h2>

          <button onClick={() => setMobileOpen(false)}>
            <X size={28} />
          </button>
        </div>

        <nav className="flex flex-col p-8 gap-7">
          {links.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="text-lg text-gray-700 hover:text-amber-600 transition"
            >
              {link.name}
            </Link>
          ))}

          <button className="mt-6 bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-full transition-all duration-300">
            Reserve Table
          </button>
        </nav>
      </aside>
    </>
  );
}