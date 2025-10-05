// import React from "react";

// interface Props {
//   tab: "Exterior" | "Interior";
//   setTab: (tab: "Exterior" | "Interior") => void;
//   setSelectedImage: (img: string) => void;
// }

// const exteriorImages = ["/images/exterior1.jpg"];
// const interiorImages = ["/images/interior1.jpg"];

// const ProjectTabs: React.FC<Props> = ({ tab, setTab, setSelectedImage }) => {
//   return (
//     <div className="flex mb-4 space-x-4">
//       {["Exterior", "Interior"].map((label) => (
//         <button
//           key={label}
//           className={`px-6 py-2 text-sm font-medium ${
//             tab === label ? "bg-white text-black" : "bg-gray-800"
//           } rounded`}
//           onClick={() => {
//             setTab(label as "Exterior" | "Interior");
//             setSelectedImage(
//               label === "Exterior" ? exteriorImages[0] : interiorImages[0]
//             );
//           }}
//         >
//           {label}
//         </button>
//       ))}
//     </div>
//   );
// };

// export default ProjectTabs;

import React from "react";

type Props = {
  tab: "Exterior" | "Interior";
  onChange: (tab: "Exterior" | "Interior") => void;
  leftLabel?: string; // نص ظاهر على التاب الأول (حسب معاينة التصميم مكتوب Extirior)
  rightLabel?: string; // نص التاب الثاني
};

const ProjectTabs: React.FC<Props> = ({
  tab,
  onChange,
  leftLabel = "Exterior",
  rightLabel = "Interior",
}) => {
  const base =
    "w-1/2 py-2 text-sm md:text-base font-medium transition rounded-md";
  const active = "bg-white text-black";
  const idle = "bg-neutral-800 text-white hover:bg-neutral-700";

  const isExt = tab === "Exterior";

  return (
    <div className="p-2 bg-neutral-900/60 border-b border-white/10">
      <div className="mx-auto max-w-sm flex gap-2">
        <button
          className={`${base} ${isExt ? active : idle}`}
          onClick={() => onChange("Exterior")}
        >
          {leftLabel}
        </button>
        <button
          className={`${base} ${!isExt ? active : idle}`}
          onClick={() => onChange("Interior")}
        >
          {rightLabel}
        </button>
      </div>
    </div>
  );
};

export default ProjectTabs;
