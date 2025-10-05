import React from "react";
import Container from "../../../common/Container";
import About1 from "../../../../assets/images/About/About-1.jpg";
import About2 from "../../../../assets/images/About/About-2.jpg";

const AboutSecond = () => {
  return (
    <Container>
      <section className="flex flex-col lg:flex-row items-center justify-between py-16 gap-10 mb-12">
        {/* Content */}
        <div className="flex-1 flex flex-col gap-6">
          <h4 className="text-[#ACC1AB] text-xl font-medium">About Us</h4>
          <h2 className="text-[#E5E5E5] text-3xl md:text-4xl font-bold leading-tight">
            We believe every design tells a story, and every space deserves to
            be a masterpiece.
          </h2>
          <div className="space-y-4">
            <p className="text-[#7A7A7A] text-lg md:text-xl leading-relaxed">
              AL - Johara Architecture was founded as a symbol of excellence in
              architectural design.
            </p>
            <p className="text-[#7A7A7A] text-lg md:text-xl leading-relaxed">
              We merge creativity, precision, and modern technology to transform
              dreams into tangible realities.
            </p>
          </div>
        </div>

        {/* Images */}
        <div className="flex-1 flex flex-col sm:flex-row gap-4">
          <img
            src={About1}
            className="w-full sm:w-1/2 h-100 object-cover  shadow-md"
            alt="About us 1"
          />
          <img
            src={About2}
            className="w-full sm:w-1/2 h-100 object-cover  shadow-md mt-4 sm:mt-12"
            alt="About us 2"
          />
        </div>
      </section>
    </Container>
  );
};

export default AboutSecond;
