import React, { useState } from "react";
import Link from "./Link";
import { Menu, X } from "lucide-react";

const navLinks = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const Nav = () => {
  const [open, setOpen] = useState(false);
  const links = navLinks.map((rout) => <Link key={rout.id} rout={rout} />);

  return (
    <nav className="relative p-6 text-lg font-bold">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <button
            className="md:hidden mr-3"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>

          <h3 className="ml-1">My NavBar</h3>
        </div>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-4">{links}</ul>

        <button className="hidden md:inline-block">sign in</button>
      </div>

      {/* Mobile menu (shown when open) */}
      {open && <ul className="flex flex-col gap-2 mt-4 md:hidden">{links}</ul>}
    </nav>
  );
};

export default Nav;
