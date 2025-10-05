import AboutHero from "../../../../assets/images/About/about.png";
import AboutBottom from "../../../../assets/images/About/bottom.png";
import AboutTop from "../../../../assets/images/About/top.png";

const HeroAbout = () => {
  return (
    <div className="relative w-full overflow-hidden min-h-[650px] flex items-center justify-center bg-gradient-to-br  px-4 sm:px-6 lg:px-8">
      <img
        src={AboutHero}
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />

      <div className="absolute inset-0 bg-[#000] opacity-80 z-10" />

      <div className="relative z-20 flex flex-col items-center justify-center text-center text-white h-full px-4 w-full min-h-[450px]">
        {/* images  */}
        <div>
          <img
            src={AboutTop}
            className="absolute top-0 left-0 right:left-15  object-cover z-0"
          />
          <img
            src={AboutBottom}
            className="absolute bottom-0 right-0 md:right-15  object-cover z-0"
          />
        </div>
        {/* content  */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-[#ACC1AB]">
            Designing Spaces with Luxury & Innovation
          </h1>
          <p className="mt-4 text-lg md:text-2xl text-white text-center max-w-4xl">
            At Al-Johara, we create spaces that reflect elegance and
            functionality, blending beauty with purpose.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroAbout;
