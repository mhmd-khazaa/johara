// import React, { useMemo, useState } from "react";
// import Container from "../../../common/Container";
// import ImageGallery from "./component/imageGallery/ImageGallery";
// import ProjectTabs from "./component/projectTabs/ProjectTabs";
// import ProjectInfo from "./component/projectInfo/ProjectInfo";
// import MainText from "../../../common/mainText/MainText";

// import s from "../../../../assets/images/project/hero.jpg";
// import f from "../../../../assets/images/details/hero.jpg";

// const exteriorImages = [s, s, s, s, s, s, s, s, s, s, s, s];
// const interiorImages = [f];

// const ProjectDetailsGallery: React.FC = ({
//   details,
//   exteriorImages,
//   interiorImages,
// }: any) => {
//   const [tab, setTab] = useState<"Exterior" | "Interior">("Exterior");

//   const images = useMemo(
//     () => (tab === "Exterior" ? exteriorImages : interiorImages),
//     [tab]
//   );

//   const [selectedImage, setSelectedImage] = useState<string>(images[0]);

//   React.useEffect(() => {
//     setSelectedImage(images[0]);
//   }, [images]);

//   return (
//     <div className="text-white mt-12">
//       <Container>
//         <MainText name="project Details " />

//         <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
//           {/* Thumbnail Section */}
//           <aside className="order-2 md:order-1 md:col-span-2 h-full">
//             <div className="h-full">
//               <ImageGallery
//                 images={images}
//                 selectedImage={selectedImage}
//                 onSelect={setSelectedImage}
//               />
//             </div>
//           </aside>

//           {/* Main Image + Tabs */}
//           <main className="order-1 md:order-2 md:col-span-7 h-full flex flex-col">
//             <div className="flex flex-col rounded-2xl overflow-hidden border border-white/10 h-full">
//               {/* Tabs header */}
//               <ProjectTabs
//                 tab={tab}
//                 onChange={(t) => setTab(t)}
//                 leftLabel="Extirior"
//                 rightLabel="Interior"
//               />

//               <div className="flex-1">
//                 <img
//                   src={selectedImage}
//                   alt="project preview"
//                   className="w-full h-3/4 object-cover"
//                   loading="eager"
//                 />
//               </div>
//             </div>
//           </main>

//           {/* Project Info */}
//           <aside className="order-3 md:col-span-3 h-full">
//             <div className="h-full rounded-2xl border border-white/10 overflow-y-auto">
//               <ProjectInfo details={details} />
//             </div>
//           </aside>
//         </div>
//       </Container>
//     </div>
//   );
// };

// export default ProjectDetailsGallery;

import React, { useMemo, useState, useEffect } from "react";
import ImageGallery from "./component/imageGallery/ImageGallery";
import ProjectTabs from "./component/projectTabs/ProjectTabs";
import ProjectInfo from "./component/projectInfo/ProjectInfo";
import ContactCTA from "../../../common/ContactCTA/ContactCTA";
import MainText from "../../../common/mainText/MainText";

type Detail = { title: string; text: string };

type Props = {
  details?: Detail[];
  exteriorImages: string[];
  interiorImages: string[];
};

const FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='675'><rect width='100%' height='100%' fill='#111'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#aaa' font-family='sans-serif' font-size='24'>No image</text></svg>`
  );

const ProjectDetailsGallery: React.FC<Props> = ({
  details = [],
  exteriorImages = [],
  interiorImages = [],
}) => {
  const [tab, setTab] = useState<"Exterior" | "Interior">("Exterior");

  const images = useMemo(
    () => (tab === "Exterior" ? exteriorImages : interiorImages),
    [tab, exteriorImages, interiorImages]
  );

  const first = images?.[0] ?? FALLBACK;
  const [selected, setSelected] = useState<string>(first);

  useEffect(() => {
    setSelected(images?.[0] ?? FALLBACK);
  }, [images]);

  return (
    <section className="text-white mt-24">
      {/* العنوان + التبويبات */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MainText name="project Details " />

        <div className="max-w-3xl mx-auto mb-4">
          <ProjectTabs
            tab={tab}
            onChange={(t) => setTab(t)}
            leftLabel="Exterior"
            rightLabel="Interior"
          />
        </div>
      </div>

      {/* الشبكة الرئيسية: [ثَمبنيلز | صورة | معلومات] */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* على الشاشات الكبيرة: 110px | auto | 360px */}
        <div
          className="grid grid-cols-1 gap-6
                        lg:[grid-template-columns:110px_minmax(0,1fr)_360px]"
        >
          {/* الثمبنيلز */}
          <aside className="order-3 lg:order-1">
            <ImageGallery
              images={images?.length ? images : [FALLBACK]}
              selectedImage={selected}
              onSelect={setSelected}
            />
          </aside>

          {/* الصورة الرئيسية */}
          <main className="order-1 lg:order-2 rounded-2xl overflow-hidden">
            <div className="relative w-full aspect-[4/3] lg:aspect-[16/13] rounded-2xl overflow-hidden">
              <img
                src={selected}
                alt="Project main"
                className="absolute inset-0 w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </main>

          {/* كارت المعلومات */}
          <aside className="order-2 lg:order-3">
            <div
              className="rounded-2xl bg-white/5 border border-white/15 backdrop-blur-sm
                            p-6 max-h-[70vh] overflow-auto"
            >
              <ProjectInfo details={details} />
            </div>
          </aside>
        </div>
      </div>

      <div className="mt-24">
        <ContactCTA />
      </div>
    </section>
  );
};

export default ProjectDetailsGallery;
