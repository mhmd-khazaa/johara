import React from "react";
import Container from "../Container";
// import AboutBottom from "../../../../assets/images/About/bottom.png";
import AboutBottom from "../../../assets/images/About/bottom.png";
// import AboutTop from "../../../../assets/images/About/top.png";
import AboutTop from "../../../assets/images/About/top.png";

const ContactCTA: React.FC = () => {
  return (
    <Container>
      <div className="relative">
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
        <div className=" relative bg-[#7A7A7A33] text-white rounded-2xl px-6 py-10 text-center max-w-xl mx-auto ">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold mb-4">
            Let’s stay in touch
          </h2>
          <p className="text-sm md:text-base text-[#E5E5E5] mb-6">
            Have an exclusive architectural project? We are here to assist!
            Contact us now for a free consultation.
          </p>
          <a
            href="https://wa.me/966957432443"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#627064] hover:bg-[#3b443c] text-white text-sm font-medium px-5 py-2 rounded-md transition-colors"
          >
            Send Whatsapp Directly
          </a>
        </div>
      </div>
    </Container>
  );
};

export default ContactCTA;
