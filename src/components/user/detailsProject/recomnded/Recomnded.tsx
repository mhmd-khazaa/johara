import React from "react";
import MainText from "../../../common/mainText/MainText";
import { useNavigate } from "react-router-dom";
import { ProjectCard } from "../../project/ProjectGallery/ProjectGallery";

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800'><rect width='100%' height='100%' fill='#111'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#888' font-family='sans-serif' font-size='20'>No Image</text></svg>`
  );

function Recommended({ items = [] as any }) {
  const navigate = useNavigate();
  const list = Array.isArray(items) ? items.slice(0, 3) : [];

  return (
    <section className="mt-16">
      <MainText name="Recommended Projects" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((p) => {
          const img =
            p.mainImage ||
            // @ts-ignore
            p.images?.exterior?.[0]?.url ||
            // @ts-ignore
            (Array.isArray(p.images) ? (p.images[0] as string) : "") ||
            PLACEHOLDER;

          return (
            <ProjectCard
              key={p.id}
              title={p.name}
              location={p.location}
              imgSrc={p.mainImage}
              onClick={() => navigate(`/project/details/${p.id}`)}
            />
          );
        })}
      </div>
    </section>
  );
}

export default Recommended;
