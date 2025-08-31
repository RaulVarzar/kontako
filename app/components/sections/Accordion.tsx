"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import data from "@/data/data.json";
const sections = data.accordion;

export default function Accordion() {
  const [selected, setSelected] = useState(0);

  return (
    <section
      aria-label="Accordion Section"
      className="w-full lg:h-screen grid place-content-center bg-neutral-900 lg:py-[8vh] xl:py-[10vh]"
    >
      <div className="flex flex-col gap-4 md:gap-8 xl:gap-12 w-full max-w-screen-2xl lg:min-h-[84vh] xl:min-h-[80vh] mx-auto  ">
        <h1 className="text-orange-600 text-xl uppercase font-semibold">
          Innovation on multiple levels
        </h1>
        <div className="flex w-full   mx-auto   overflow-hidden">
          {sections.map((section, index) => {
            const isOpen = selected === index;

            return (
              <motion.div
                key={index}
                onClick={() => setSelected(index)}
                className={`relative flex w-fit items-center border-r border-neutral-700  justify-center cursor-pointer overflow-hidden ${
                  isOpen ? "" : ""
                }`}
                animate={{ flex: isOpen ? 5 : 1 }}
                transition={{
                  duration: 0.6,
                  ease: [0.7, 0, 0.25, 1],
                }}
              >
                {/* Title, only visible when closed */}
                <div className="overflow-hidden  h-full">
                  <motion.div
                    animate={isOpen ? { x: "-0%", width: 0 } : { x: "0%" }}
                    transition={{ duration: 0.25, ease: [0.7, 0, 0.25, 1] }}
                    className="flex flex-col w-10 md:w-12 xl:w-14 h-full overflow-hidden"
                  >
                    <span className="text-3xl md:text-4xl lg:text-5xl  font-normal text-white self-stretch  w-full text-center ">
                      0{index + 1}
                    </span>
                    <div className="h-full flex items-center justify-center">
                      <motion.h2
                        className="z-10 -rotate-90 text-xl text-neutral-200 md:text-2xl lg:text-3xl  2xl:text-4xl whitespace-nowrap uppercase font-medium tracking-wide  w-fit"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        {section.title}
                      </motion.h2>
                    </div>
                  </motion.div>
                </div>

                {/* Content only visible when opened */}

                <motion.div
                  className="flex 0 flex-col gap-2 z-10 overflow-hidden h-full max-w-2xl"
                  initial={{ width: 0 }}
                  animate={isOpen ? { width: "100%" } : { width: 0 }}
                  exit={{ width: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.h2
                    className="z-10 text-xl text-neutral-100 sm:text-2xl  md:text-3xl text-balance font-bold text-left max-w-lg lg:text-5xl 2xl:text-6xl  uppercase tracking-wide"
                    initial={{ opacity: 0 }}
                    animate={
                      isOpen
                        ? {
                            opacity: 1,
                            transition: { duration: 0.5, delay: 0.3 },
                          }
                        : {
                            opacity: 0,
                            transition: { duration: 0.2, delay: 0 },
                          }
                    }
                    transition={{ ease: [0.7, 0, 0.25, 1] }}
                  >
                    {section.title}
                  </motion.h2>

                  <motion.img
                    src={section.image}
                    alt={section.title}
                    className="w-9/12 aspect-[10/16] -mt-[1.5rem] max-h-[60vh] place-self-end object-cover"
                    initial={false}
                    animate={{
                      filter: isOpen ? "blur(0px)" : "blur(4px)",
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.65, delay: 0.6 }}
                  />
                  <motion.div
                    animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="flex flex-row mt-[1rem] md:mt-[2rem] xl:mt-[3rem] 2xl:mt-[4rem]"
                  >
                    <span className="grow text-3xl text-neutral-300">
                      0{index + 1}
                    </span>
                    <p className="text-base md:text-lg w-9/12 text-neutral-400 font-light">
                      {section.text}
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
