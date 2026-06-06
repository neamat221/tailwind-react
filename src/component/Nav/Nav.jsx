import React from "react";
import Link from "./link";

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

// export default navLinks;
const Nav = () => {
  return (
    <nav>
      {/* First navi */}
      <ul className="flex justify-between p-6 bg-amber-300">
        {navLinks.map((rout) => (
          <Link key={rout.id} rout={rout} />
        ))}
      </ul>

      {/* seceond */}

      {/* <ul className="flex justify-between p-8 bg-amber-400">
        <li>
          <a href="">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/blog">Blog</a>
        </li>
      </ul> */}
    </nav>
  );
};

export default Nav;
