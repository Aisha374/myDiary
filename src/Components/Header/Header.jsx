import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiOutlineMenu } from "react-icons/hi";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Sticky Blur Navbar */}
      <nav
        className="
          bg-pink-200/70
          backdrop-blur-md
          border-b border-pink-300/40
          px-4 lg:px-6 py-2.5
          transition-all duration-300
        "
      >
        <div className="flex justify-between items-center mx-auto max-w-screen-xl">

          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.kbNVI6GFaTlakbpUVJNC4wHaGL?pid=Api&P=0&h=180"
              className="mr-5 h-12"
              alt="Logo"
            />
          </Link>

          {/* Desktop Nav (CENTER) */}
          <div className="hidden lg:flex items-center justify-center gap-10 flex-1">
            {["Home", "About"].map((name) => (
              <NavLink
                key={name}
                to={name === "Home" ? "/" : "/about"}
                className={({ isActive }) =>
                  `relative px-2 py-1
                   font-[var(--font-diary)] font-bold italic text-lg
                   transition-all duration-300
                   after:content-[''] after:absolute after:left-0 after:-bottom-1
                   after:h-[2px] after:w-full after:bg-pink-700
                   after:scale-x-0 after:origin-left after:transition-transform
                   ${
                     isActive
                       ? "text-pink-700 after:scale-x-100"
                       : "text-gray-700 hover:text-pink-600 hover:after:scale-x-100"
                   }`
                }
              >
                {name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Button (RIGHT) */}
          <div className="hidden lg:flex items-center">
            <Link
              className="
                font-[var(--font-diary)] font-bold italic
                text-white bg-pink-700
                px-6 py-2 rounded-lg
                hover:bg-pink-600 transition
              "
            >
              Get started
            </Link>
          </div>

          {/* Hamburger (Mobile ONLY) */}
          <button
            className="lg:hidden text-3xl"
            onClick={() => setOpen(!open)}
          >
            {open ? "✕" : <HiOutlineMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`${open ? "block" : "hidden"} lg:hidden`}>
          <ul
            className="
              mt-4 flex flex-col gap-3
              bg-pink-100/90 backdrop-blur-md
              p-4 rounded-lg
              font-[var(--font-diary)] font-bold italic
            "
          >
            {["Home", "About"].map((name) => (
              <NavLink
                key={name}
                to={name === "Home" ? "/" : "/about"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `relative px-3 py-2
                   transition-all duration-300
                   after:content-[''] after:absolute after:left-0 after:-bottom-1
                   after:h-[2px] after:w-3/4 after:bg-pink-700
                   after:scale-x-0 after:origin-left after:transition-transform
                   ${
                     isActive
                       ? "text-pink-700 after:scale-x-100"
                       : "text-gray-700 hover:text-pink-600 hover:after:scale-x-100"
                   }`
                }
              >
                {name}
              </NavLink>
            ))}

            <Link
              className="
                mt-2 text-center
                text-white bg-pink-700
                px-4 py-2 rounded-lg
                font-bold italic
              "
            >
              Get started
            </Link>
          </ul>
        </div>
      </nav>
    </header>
  );
}
