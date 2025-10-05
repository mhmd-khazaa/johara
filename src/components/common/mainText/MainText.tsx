import React from "react";

type MainTextProps = {
  name: string;
};

function MainText({ name }: MainTextProps) {
  return (
    <div className="text-4xl font-bold mb-8 text-[#ACC1AB] text-center">
      {name}
    </div>
  );
}

export default MainText;
