import AboutBottom from "../../../../assets/images/About/bottom.png";
import AboutTop from "../../../../assets/images/About/top.png";

function HeaderContact() {
  return (
    <div className="relative w-full overflow-hidden min-h-[650px] flex items-center justify-center bg-gradient-to-br  px-4 sm:px-6 lg:px-8">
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
            Connect With Us
          </h1>
          <p className="mt-4 text-lg md:text-4xl text-white text-center max-w-4xl font-bold">
            Because Every Great Idea Starts with a Conversation!
          </p>
          <p className="mt-4 text-lg md:text-md text-white text-center max-w-4xl">
            We’re here to assist you, whether you need architectural
            consultation or have inquiries about our services.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HeaderContact;
