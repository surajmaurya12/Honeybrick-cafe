import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["Home", "Menu", "Specials", "Gallery", "Events", "Contact", "Community"];

  return (
    <nav className="fixed w-full bg-yellow-950 bg-opacity-95 shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold text-white ">Honeybrick Café</a>

        {/* Hamburger menu for mobile */}
        <div
          className="md:hidden flex flex-col cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <span className="w-6 h-0.5 bg-white my-1 transition-all"></span>
          <span className="w-6 h-0.5 bg-white my-1 transition-all"></span>
          <span className="w-6 h-0.5 bg-white my-1 transition-all"></span>
        </div>

        {/* Navbar links */}
        <ul
          className={`md:flex md:items-center md:static absolute left-0 w-full md:w-auto bg-yellow-900 md:bg-transparent transition-all duration-500 ${
            open ? "top-16" : "top-[-400px]"
          }`}
        >
          {links.map((link) => (
            <li key={link} className="md:mx-3 my-3 md:my-0 text-center">
              <a
                href={`#${link.toLowerCase()}`}
                className="font-semibold text-white hover:bg-yellow-800 px-4 py-2 rounded-full transition"
                onClick={() => setOpen(false)} // Close menu on click
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
