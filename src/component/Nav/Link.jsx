import React from "react";

const Link = ({ rout }) => {
  return (
    <li className="bg-amber-200 ">
      <a className="text-blue-600 hover:text-blue-800 " href={rout.path}>
        {rout.name}
      </a>
    </li>
  );
};

export default Link;
