"use client";
import { motion } from "framer-motion";
import UserCard from "../ui/UserCard";
import Image from "next/image";

const Advantages = () => {
  return (
    <section className="w-full h-screen bg-gray-50 ">
      <h2 className="text-orange-500 brightness-90 uppercase py-8 lg:py-12 2xl:py-16 text-xl tracking-tight max-w-screen-2xl mx-auto px-8">
        Why does it have to be Kontako?
      </h2>

      <div className="grid max-w-7xl mx-auto relative">
        <div className=" flex items-center justify-center border-red-700 absolute left-0 top-0 w-4/12 h-full">
          <div className="text-gray-700 w-full h-fit min-h-[70%] bg-white shadow-lg rounded-md  p-8">
            <h1 className="uppercase font-semibold text-xl xl:text-2xl text-gray-800 tracking-tight py-4">
              Our advantages
            </h1>
            <ul className="flex flex-col  uppercase py-4">
              <li className="border-gray-300 border-t py-3 px-1 font-medium  text-gray-600">
                Modern architecture and technology
              </li>
              <li className="border-gray-300 border-t py-3 px-1 font-medium  text-gray-600">
                Efficient layout design
              </li>
              <li className="border-gray-300 border-t py-3 px-1 font-medium text-gray-600">
                Short implementation time
              </li>
              <li className="border-gray-300 border-t py-3 px-1 font-medium text-gray-600">
                Years of guarantee
              </li>
            </ul>
          </div>
        </div>
        <div className=" w-9/12 place-self-end aspect-video overflow-hidden rounded-md shadow-md">
          <img
            src="/images/advantages/1.jpg"
            alt="Advantages Image"
            className=" object-cover object-top h-full w-full z-50"
          />
        </div>
      </div>
    </section>
  );
};

export default Advantages;
