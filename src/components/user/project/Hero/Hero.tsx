import React from "react";
import ProjectHero from "../../../../assets/images/project/hero.jpg";
import AboutBottom from "../../../../assets/images/About/bottom.png";
import AboutTop from "../../../../assets/images/About/top.png";
import Button from "../../../common/Button/Button";

const HeroProject = () => {
  return (
    <div className="relative w-full overflow-hidden min-h-[650px] flex items-center justify-center bg-gradient-to-br  px-4 sm:px-6 lg:px-8">
      <img
        src={ProjectHero}
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />

      <div className="absolute inset-0 bg-[#000] opacity-80 z-10" />

      <div className="relative z-20 flex flex-col items-center justify-center text-center text-white h-full px-4 w-full min-h-[450px]">
        {/* content  */}
        <div>
          <h4 className="text-[#627064] text-3xl font-semibold">
            Explore Our Unique
          </h4>
          <h1 className="text-4xl md:text-5xl font-bold text-[#ACC1AB] my-2">
            Architectural Creations
          </h1>
          <p className="mt-4 text-lg md:text-2xl text-white text-center max-w-4xl">
            An exceptional architectural experience that inspires creativity and
            redefines luxury.
          </p>
        </div>

        <Button content="Go to Projects" link="#" />
      </div>
    </div>
  );
};

export default HeroProject;
