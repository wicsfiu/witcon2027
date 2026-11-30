import Hero from "../components/sections/Hero";
import CountdownTimer from "../components/sections/CountdownTimer";
import WhatIsWitconHome from "../components/sections/WhatIsWitconHome";
import Stats from "../components/sections/Stats";
import Sponsors from "../components/sections/Sponsors";
import Faq from "../components/sections/FAQ";
import witconBackground from '../assets/witcon_new.jpeg';

export default function Home() {
  return (
    <>
        
      <Hero />

      <div
        className="relative flex w-full flex-col overflow-visible bg-no-repeat
                  bg-top bg-[#0f6b55]
                  aspect-9/16 md:aspect-1530/1020"
        style={{
          backgroundImage: `url(${witconBackground})`,
          backgroundSize: "100% auto",           // full width, height follows, never cropped
        }}
      >
        <CountdownTimer />
        <WhatIsWitconHome />
      </div>

      <Stats />
      <Sponsors />
      <Faq />

    </>
    
  );
}