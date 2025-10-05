// pages/user/DetailsProject/ProjectDescription.tsx
import React from "react";
import Container from "../../../common/Container";

const ProjectDescription: React.FC<{
  main: string;
  second: string;
  third: string;
  location: string;
  date: string;
}> = ({ main, second, third, location, date }) => {
  return (
    <section className="text-white text-center mt-12">
      <h2 className="text-2xl font-semibold leading-snug whitespace-pre-line">
        {main}
      </h2>

      <div className="mt-8 max-w-5xl mx-auto space-y-5 text-gray-300 text-sm md:text-base">
        {second && <p>{second}</p>}
        {third && <p>{third}</p>}
      </div>

      <div className="flex flex-col md:flex-row justify-center gap-8 mt-10 text-white text-sm">
        <div>
          <span className="text-[#ACC1AB] font-medium">Location:</span>{" "}
          {location}
        </div>
        <div>
          <span className="text-[#ACC1AB] font-medium">Date:</span> {date}
        </div>
      </div>
    </section>
  );
};

export default ProjectDescription;
