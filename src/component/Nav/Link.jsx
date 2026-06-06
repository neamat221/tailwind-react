import React from "react";

const Link = ({ rout }) => {
  return (
    <li>
      <a className="text-blue-600 hover:text-blue-800 " href={rout.path}>
        {rout.name}
      </a>
    </li>
  );
};

export default Link;
