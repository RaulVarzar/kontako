import React from "react";

const Hamburger = () => {
  return (
    <div className="flex flex-col gap-2 cursor-pointer z-50  justify-center">
      <span className="h-1 w-12 rounded-full bg-gray-100"></span>
      <span className="h-1 w-9 rounded-full bg-gray-100"></span>
    </div>
  );
};

export default Hamburger;
