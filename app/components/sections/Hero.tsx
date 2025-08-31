"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const HeroSectiosn = () => {
  const progressTrackerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: progressTrackerRef,
    offset: ["end", "start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0vh", "-20vh"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);

  const textY = useTransform(scrollYProgress, [0, 1], ["0vh", "-50vh"]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  return (
    <>
      <section className="w-full h-screen bg-base-200 sticky top-0 left-0 overflow-hidden -z-10 ">
        <motion.div
          style={{
            y: backgroundY,
            scale: backgroundScale,
          }}
          className=" absolute bottom-0 w-full h-full"
        >
          <Image
            src="/images/hero/hero-image.jpg"
            alt="Background"
            fill
            style={{ objectFit: "cover", zIndex: -10 }}
            priority
            quality={100}
            className="object-bottom"
          />
        </motion.div>

        <motion.div
          style={{ y: textY, scale: textScale }}
          className="flex flex-col text-white origin-top-left items-center sm:items-start w-full h-fit px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32 py-4 md:py-6 lg:py-10 xl:py-12 2xl:py-16 absolute bottom-0 left-0"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold uppercase">
            The future
          </h1>
          <div className="flex flex-row gap-2  items-end">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold uppercase">
              of home living
            </h1>
            <span className="bg-orange-500 size-2 md:size-5 2xl:size-6 mb-1 md:mb-2 xl:mb-3"></span>
          </div>

          <h2 className="mt-4 text-xl sm:text-2xl xl:text-3xl max-w-3xl font-light">
            Treat us with your dreams! We are ready to help you build the dream
            property that will be your future.
          </h2>
        </motion.div>
      </section>
      <div ref={progressTrackerRef} className="h-1 relative"></div>
    </>
  );
};

export default HeroSectiosn;
