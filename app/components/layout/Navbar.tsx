import React from "react";
import Hamburger from "../ui/Hamburger";
import ContactButton from "../ui/ContactButton";

const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 px-8 py-4 sm:py-6 md:py-8 lg:py-10 2xl:pt-12 2xl:pb-16 flex flex-row w-full z-50 md:px-16 lg:px-24 xl:px-32 2xl:px-48 items-center">
      <div className="absolute top-0 -z-10 left-0 w-full h-full  fade-mask backdrop-blur-xs"></div>
      <Hamburger />
      <span className="text-4xl font-semibold grow w-full text-gray-50 text-center ">
        KONTAKO
      </span>
      <ContactButton />
    </div>
  );
};

export default Navbar;
