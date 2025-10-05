import React from "react";
import Promo from "../../../assets/videos/promo.gif";
import Button from "../../common/Button/Button";

function Index() {
  return (
    <div>
      {" "}
      <div className="relative h-screen w-full overflow-hidden ">
        <img
          src={Promo}
          alt="Background Animation"
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        />

        <div className="absolute inset-0 bg-[#1E1E1EE5] opacity-90 z-10" />

        <div className="relative z-20 flex flex-col items-center justify-center text-center text-white h-full px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-[#ACC1AB]">
            Welcome to AI - Johara Architecture
          </h1>
          <p className="mt-4 text-lg md:text-2xl text-gray-200">
            Transforming Visions into Reality
          </p>

          <Button content="Let's Start" link="about" />

          <div className="flex space-x-4 mt-6">
            <a href="#" className="text-white hover:text-green-300">
              <i className="fab fa-linkedin text-xl"></i>
            </a>
            <a href="#" className="text-white hover:text-green-300">
              <i className="fab fa-instagram text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Index;
