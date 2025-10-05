// import React from "react";

// const Row: React.FC<{ label: string; value: React.ReactNode }> = ({
//   label,
//   value,
// }) => (
//   <div className="flex items-start gap-2 text-sm md:text-[16px] leading-6">
//     <span className="select-none">•</span>
//     <div>
//       <strong className="text-[#ACC1AB]">{label}: </strong>
//       <span className="text-[#E5E5E5]">{value}</span>
//     </div>
//   </div>
// );

// const ProjectInfo: React.FC = () => {
//   return (
//     <div className="flex flex-col  justify-between h-full bg-[#7A7A7A80] border border-white/10 rounded-md p-5 md:p-6 space-y-3">
//       <Row label="Bathrooms" value="6" />
//       <Row label="Floors" value="2 + Private Garden" />
//       <Row label="Project Type" value="Residential Villa" />
//       <Row label="Built-up Area" value="500 m²" />
//       <Row label="Total Area" value="800 m²" />
//       <Row label="Parking" value="Space for 3 Cars" />
//       <Row label="Rooms" value="5 Bedrooms + 3 LivingRooms + Private Pool" />
//       <Row label="Contractor" value="Al - Johara Architecture" />
//     </div>
//   );
// };

// export default ProjectInfo;

// pages/user/DetailsProject/component/projectInfo/ProjectInfo.tsx
// pages/user/DetailsProject/component/projectInfo/ProjectInfo.tsx
import React from "react";

export type Detail = { title: string; text: string };

type Props = {
  details?: Detail[]; // [{ title, text }, ...]
};

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({
  label,
  value,
}) => (
  <div className="flex items-start gap-2 text-sm md:text-base leading-6">
    <span className="select-none">•</span>
    <div>
      <strong className="text-[#ACC1AB]">{label}: </strong>
      <span className="text-[#E5E5E5]">{value}</span>
    </div>
  </div>
);

const ProjectInfo: React.FC<Props> = ({ details }) => {
  const items = details ?? [];

  if (!items.length) {
    return (
      <div className="h-full rounded-2xl border border-white/10 p-5 md:p-6">
        <p className="text-sm text-gray-400">No details available.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-between h-full bg-[#7A7A7A80] border border-white/10 rounded-2xl p-5 md:p-6">
      <div className="flex flex-col gap-5">
        {items.map((d, idx) => (
          <Row key={`${d.title}-${idx}`} label={d.title} value={d.text} />
        ))}
      </div>
    </div>
  );
};

export default ProjectInfo;
