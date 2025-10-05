import React from "react";
import imgHero from "../../../../assets/images/details/hero.jpg";

const Hero: React.FC = ({ mainImage, title }: any) => {
  return (
    <div className="bg-black text-white ">
      {/* Title and Breadcrumb */}
      <div className="text-center  pb-10 pt-22">
        <h1 className="text-3xl font-semibold mb-2">{title}</h1>
        {/* <p className="text-[#ACC1AB]">Home \ Project</p> */}
      </div>

      {/* Project Image */}
      <div>
        <img
          src={mainImage}
          alt="Project"
          className="w-full h-[72vh] rounded-lg shadow-lg object-cover"
        />
      </div>
    </div>
  );
};

export default Hero;
