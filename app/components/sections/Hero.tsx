import Image from "next/image";
import React from "react";

const HeroSectiosn = () => {
  return (
    <section className="w-full h-screen bg-base-200 sticky top-0 left-0 overflow-hidden -z-10 ">
      <Image
        src="/images/hero/hero-image.jpg"
        alt="Background"
        fill
        style={{ objectFit: "cover", zIndex: -10 }}
        priority
        quality={100}
        className=" absolute bottom-0 object-bottom"
      />
      <div className="flex flex-col text-white items-center sm:items-start w-full h-fit px-8 md:px-12 lg:px-16 xl:px-24 2xl:px-32 py-4 md:py-6 lg:py-10 xl:py-12 2xl:py-16 absolute bottom-0 left-0">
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
      </div>
    </section>
  );
};

export default HeroSectiosn;
