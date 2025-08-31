"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import UserCard from "../ui/UserCard";
import Image from "next/image";
import data from "@/data/data.json";
import { IoIosArrowRoundForward } from "react-icons/io";

const Advantages = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  console.log(selectedCategory);

  return (
    <section className="w-full h-screen bg-gray-50 ">
      <h2 className="text-orange-500 brightness-90 uppercase py-8 lg:py-12 2xl:py-16 text-xl tracking-tight max-w-screen-2xl mx-auto px-8">
        Why does it have to be Kontako?
      </h2>

      <div className="grid max-w-screen-2xl mx-auto relative">
        <div className="flex items-center justify-center absolute left-0 top-0 w-4/12 h-full z-10">
          <div className="text-gray-700 w-full h-fit min-h-[70%] bg-white shadow-md rounded-md p-8">
            <h1 className="uppercase font-semibold text-xl xl:text-2xl text-gray-800 tracking-tight py-4">
              Our advantages
            </h1>
            <CategorySelector
              categories={data.advantages}
              handleClick={handleCategoryClick}
              selectedCategory={selectedCategory}
            />
          </div>
        </div>
        <CategoryImage
          image={selectedCategory.image}
          text={selectedCategory.text}
          selectedCategory={selectedCategory}
          categories={data.advantages}
        />
      </div>
    </section>
  );
};

export default Advantages;

const CategorySelector = ({ categories, handleClick, selectedCategory }) => {
  return (
    <ul className="flex flex-col uppercase py-4 z-10">
      {categories.map((item, index) => (
        <li
          key={index}
          onClick={() => handleClick(index)}
          className={`border-gray-300 border-t py-3 px-1  flex flex-row items-center cursor-pointer ${
            selectedCategory === index ? "" : ""
          }`}
        >
          <span
            className={`  font-medium text-gray-500 transition-colors grow duration-300 ${
              selectedCategory === index
                ? "text-orange-500 font-bold"
                : "hover:text-gray-900"
            }`}
          >
            {item.title}
          </span>

          <motion.span
            style={
              selectedCategory === index
                ? { x: 0, opacity: 1 }
                : { x: "50%", opacity: 0 }
            }
            className="text-orange-500  float-right text-4xl transition-all duration-300"
          >
            <IoIosArrowRoundForward />
          </motion.span>
        </li>
      ))}
    </ul>
  );
};

const CategoryImage = ({ text, selectedCategory, image, categories }) => {
  return (
    <div className="w-9/12 place-self-end z-0 relative aspect-video overflow-hidden rounded-md shadow-sm">
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-black/60 via-black/0 via-60% to-black/0"></div>
      <AnimatePresence mode="wait">
        <motion.span
          key={text} // important: makes AnimatePresence trigger on change
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.6 }}
          className="text-right absolute tracking-wide top-4 right-4 md:top-6 md:right-6 xl:top-8 xl:right-8 text-2xl md:text-3xl xl:text-4xl 2xl:text-5xl uppercase text-white font-semibold text-pretty w-8/12"
        >
          {text}
        </motion.span>
      </AnimatePresence>

      <AnimatePresence mode="popLayout">
        {categories.map((item, index) =>
          selectedCategory === index ? (
            <motion.div
              key={index}
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(10px)" }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute w-full h-full"
            >
              <Image
                src={item.image}
                alt="Dynamic"
                fill
                quality={100}
                className="object-cover h-full w-full z-50 object-top"
                priority
              />
            </motion.div>
          ) : null
        )}
      </AnimatePresence>
    </div>
  );
};
