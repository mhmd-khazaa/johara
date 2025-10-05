import React from "react";
import Container from "../../../common/Container";
import MainText from "../../../common/mainText/MainText";
import ImgTeam from "../../../../assets/images/About/person.jpg";
import { useFetchTeam } from "../../../../hooks/about/useAbout";

const OurTeam: React.FC = () => {
  const { data: teamMembers } = useFetchTeam();
  console.log(teamMembers);

  return (
    <Container>
      <div className="mb-12">
        <p className="text-lg mb-12 text-gray-600 leading-relaxed text-center">
          Our team consists of a group of specialized architects and designers
          who prioritize quality and innovation. With their diverse expertise,
          we create exceptional designs that bring our clients' visions to life.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers?.map((member, index) => (
            <div key={index} className=" w-full p-6 rounded-lg shadow-md">
              <img src={member.image} className="h-60 w-full" alt="" />

              <div className="text-center mt-2">
                <h3 className="text-xl font-semibold text-[#F5F1E8]">
                  {member.name}
                </h3>
                <p className="text-[#7A7A7A]">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};

export default OurTeam;
