import React from "react";

type ButtonProps = {
  content: string;
  link: string;
};

const Button: React.FC<ButtonProps> = ({ content, link }) => {
  return (
    <a
      href={link}
      // target="_blank"
      rel="noopener noreferrer"
      className="inline-block mt-6 bg-[#ACC1AB] text-black font-semibold px-6 py-2 rounded shadow hover:bg-[#788a77] hover:cursor-pointer hover:text-[#fff] transition"
    >
      {content}
    </a>
  );
};

export default Button;
