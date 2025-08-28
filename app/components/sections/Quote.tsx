"use client";
import { motion } from "framer-motion";
import UserCard from "../ui/UserCard";

const Quote = () => {
  return (
    <section className="w-full  bg-gray-50">
      <div className="items-center min-h-[60vh]  mx-auto px-8 py-12 flex flex-col gap-4 md:gap-8 xl:gap-12 justify-center">
        <h3 className="text-2xl text-orange-500 brightness-90 uppercase tracking-tight">
          Fulfil your dreams
        </h3>
        <h1 className="text-4xl md:text-5xl lg:text-6xl max-w-5xl font-extralight text-center text-gray-800">
          &quot; Kontako is committed to providing the best service in meeting
          your property needs for your future &quot;
        </h1>
        <UserCard
          name="Kianna Curtis"
          subtitle="Founder of Kontako"
          photoUrl="/images/portraits/founder.png"
        />
      </div>
    </section>
  );
};

export default Quote;
