import Quote from "./components/sections/Quote";
import HeroSectiosn from "./components/sections/Hero";
import Advantages from "./components/sections/Advantages.jsx";
import Accordion from "./components/sections/Accordion";
import Navbar from "./components/layout/Navbar";

export default function Page() {
  return (
    <>
      <Navbar />
      <HeroSectiosn />
      <Quote />
      <Advantages />
      <Accordion />
    </>
  );
}
