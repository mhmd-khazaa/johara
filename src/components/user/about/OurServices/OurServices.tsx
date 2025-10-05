import { FaHouseUser, FaDraftingCompass } from "react-icons/fa";
import Container from "../../../common/Container";
import MainText from "../../../common/mainText/MainText";
import iconMain from "../../../../assets/images/About/bottom.png";

const services = [
  {
    title: "Interior Design",
    icon: <FaDraftingCompass size={32} className="text-[#ACC1AB]" />,
    description:
      "Interior design that blends luxury with comfort, featuring meticulously crafted details that reflect your personal taste.",
  },
  {
    title: "Exterior Design",
    icon: <FaHouseUser size={32} className="text-[#ACC1AB]" />,
    description:
      "Exterior designs that reflect modernity and authenticity inspired by sophisticated architecture.",
  },
];

const OurServices = () => {
  return (
    <Container>
      <section className="bg-black text-white  relative mb-12">
        <div className="absolute top-10 left-10 w-8 h-8 ">
          <img src={iconMain} alt="" />
        </div>

        <MainText name="Our Team" />

        <h2 className="text-center text-[#E5E5E5] text-3xl font-serif font-bold mb-12 max-w-xl mx-auto">
          We provide the best solutions <br /> for your dream home
        </h2>

        <div className="max-w-4xl mx-auto flex flex-col space-y-8">
          {services.map(({ title, icon, description }, idx) => (
            <div
              key={idx}
              className={`border border-[#E6D8CC] rounded-xl p-6 flex space-x-6 hover:shadow-lg transition-shadow cursor-pointer w-full max-w-md ${
                idx === 0 ? "self-start" : "self-end"
              }`}
            >
              <div className="flex-shrink-0">{icon}</div>
              <div>
                <h3 className="text-xl font-serif font-semibold mb-2">
                  {title}
                </h3>
                <p className="text-[#7A7A7A] text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
};

export default OurServices;
