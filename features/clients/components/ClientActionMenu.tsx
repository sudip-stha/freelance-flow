import React from "react";

const ClientActionMenu = () => {
  return (
    <ul
      className="flex flex-col items-start gap-1 font-inter text-md font-medium bg-card-bg p-5 border-2 rounded-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <li className="cursor-pointer">Edit</li>
      <li className="cursor-pointer">Delete</li>
    </ul>
  );
};

export default ClientActionMenu;
