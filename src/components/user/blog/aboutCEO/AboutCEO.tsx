// import MainText from "../../../common/mainText/MainText";
// import imgOne from "../../../../assets/images/Blog/about-1.jpg";
// import imgtWO from "../../../../assets/images/Blog/about-2.jpg";
// import imgThree from "../../../../assets/images/Blog/about-3.jpg";
// import Container from "../../../common/Container";
// import { useFetchBlog } from "../../../../hooks/blog/useBlog";

// export default function AboutCEO() {
//   const { data } = useFetchBlog();

//   console.log(data.data);

//   return (
//     <section className="text-white py-12 px-4 sm:px-6 lg:px-12">
//       <Container>
//         <MainText name="About the CEO" />

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 items-start w-full">
//           {/* Left images */}
//           <div className="space-y-4 sm:space-y-6 flex flex-col items-center">
//             <img
//               src={imgOne}
//               alt="CEO Image 1"
//               className="rounded-lg shadow-lg w-56 h-72 sm:w-64 sm:h-80 lg:w-72 lg:h-96 object-cover"
//             />
//             <img
//               src={imgtWO}
//               alt="CEO Image 2"
//               className="rounded-lg shadow-lg w-56 h-72 sm:w-64 sm:h-80 lg:w-72 lg:h-96 object-cover"
//             />
//           </div>

//           {/* Center text */}
//           <div className="space-y-6 sm:space-y-8 lg:space-y-10 text-gray-200 text-sm sm:text-base leading-relaxed px-2 sm:px-4">
//             <p>
//               With over 15 years of experience in architectural design, Eng.
//               Lujain leads Johara Architecture with a vision of innovation and
//               excellence. She has successfully integrated cutting-edge
//               architectural techniques with artistic creativity, delivering
//               luxury projects both locally and internationally.
//             </p>
//             <p>
//               She started her career with a passion for unique architectural
//               designs that blend luxury with functionality. Over the years, she
//               developed a distinctive style that focuses on meticulous attention
//               to detail and incorporating the latest digital technologies into
//               architectural planning. She firmly believes that every project
//               should reflect the personality and needs of the client, making
//               each design a masterpiece of its own.
//             </p>
//             <p>
//               Under her leadership, Johara Architecture has expanded into
//               international markets, overseeing the execution of high-end
//               residential and commercial projects, establishing the firm as a
//               leader in the industry. She actively participates in global
//               architecture and design conferences, bringing the latest trends
//               and modern aesthetics to her team and clients.
//             </p>
//           </div>

//           {/* Right image with rotated label */}
//           <div className="relative flex justify-center">
//             <img
//               src={imgThree}
//               alt="CEO Main"
//               className="rounded-lg shadow-lg w-64 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[500px] object-cover"
//             />
//             <span className="absolute right-[-2rem] bottom-10 rotate-90 text-gray-400 text-xs sm:text-sm tracking-wide">
//               Eng. Lujain Mamlouk
//             </span>
//           </div>
//         </div>
//       </Container>
//     </section>
//   );
// }

import React, { useMemo } from "react";
import MainText from "../../../common/mainText/MainText";
import Container from "../../../common/Container";
import { useFetchBlog } from "../../../../hooks/blog/useBlog";

// Placeholders (تُستعمل إذا الـ API ما رجّع صور)
import imgOne from "../../../../assets/images/Blog/about-1.jpg";
import imgTwo from "../../../../assets/images/Blog/about-2.jpg";
import imgThree from "../../../../assets/images/Blog/about-3.jpg";

type ApiImage = { url?: string };
type ApiPayload = {
  id: number;
  name?: string;
  paragraph_1?: string;
  paragraph_2?: string;
  paragraph_3?: string;
  images?: ApiImage[];
};

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='1066'><rect width='100%' height='100%' fill='#0a0a0a'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#666' font-family='sans-serif' font-size='20'>No Image</text></svg>`
  );

// تنظيف نص بسيط (يشيل المسافات الزائدة)
const clean = (s?: string) => (s ? s.replace(/\s+/g, " ").trim() : "");

export default function AboutCEO() {
  const { data, isLoading, error } = useFetchBlog();
  const payload: ApiPayload | undefined = data?.data;

  const name = payload?.name || "Eng. Lujain Mamlouk";

  // paragraphs من الـ API (مع تنظيف)
  const paragraphs = useMemo(
    () =>
      [payload?.paragraph_1, payload?.paragraph_2, payload?.paragraph_3]
        .map(clean)
        .filter(Boolean) as string[],
    [payload]
  );

  // صور من الـ API (يدعم نقص الصور)
  const imgs = (payload?.images || [])
    .map((i) => i?.url)
    .filter(Boolean) as string[];
  const leftTop = imgs[0] || imgOne || PLACEHOLDER;
  const leftBottom = imgs[1] || imgTwo || PLACEHOLDER;
  const rightMain = imgs[2] || imgThree || PLACEHOLDER;

  // سكيليتون وقت التحميل
  if (isLoading) {
    return (
      <section className="text-white py-12 px-4 sm:px-6 lg:px-12">
        <Container>
          <MainText name="About the CEO" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-start w-full mt-6">
            <div className="space-y-4 animate-pulse">
              <div className="rounded-lg bg-white/10 w-full max-w-[18rem] aspect-[3/4] mx-auto" />
              <div className="rounded-lg bg-white/10 w-full max-w-[18rem] aspect-[3/4] mx-auto" />
            </div>
            <div className="space-y-4 animate-pulse">
              <div className="h-6 bg-white/10 rounded w-3/4" />
              <div className="h-4 bg-white/10 rounded w-full" />
              <div className="h-4 bg-white/10 rounded w-5/6" />
              <div className="h-4 bg-white/10 rounded w-4/6" />
              <div className="h-4 bg-white/10 rounded w-3/5" />
            </div>
            <div className="relative animate-pulse">
              <div className="rounded-lg bg-white/10 w-full max-w-[20rem] aspect-[3/4] mx-auto" />
            </div>
          </div>
        </Container>
      </section>
    );
  }

  // حتى مع الخطأ منضل نعرض فولباك
  return (
    <section className="text-white py-12 px-4 sm:px-6 lg:px-12">
      <Container>
        <MainText name="About the CEO" />

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 items-start w-full">
          {/* Left images (stack) */}
          <div className="space-y-4 sm:space-y-6 flex flex-col items-center">
            <div className="w-full max-w-[18rem] sm:max-w-[20rem] lg:max-w-none">
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden border border-white/10">
                <img
                  src={leftTop}
                  alt={`${name} — 1`}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="w-full max-w-[18rem] sm:max-w-[20rem] lg:max-w-none">
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden border border-white/10">
                <img
                  src={leftBottom}
                  alt={`${name} — 2`}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Center text */}
          <div className="relative">
            {/* شريط زخرفي بسيط على اليسار */}
            <span className="hidden sm:block absolute left-0 top-1 bottom-1 w-[3px] bg-gradient-to-b from-white/50 to-white/10 rounded-full" />
            <div className="pl-0 sm:pl-4 space-y-6 sm:space-y-7 lg:space-y-8 text-gray-200 text-[15px] sm:text-base leading-relaxed">
              {paragraphs.length > 0 ? (
                paragraphs.map((p, i) => (
                  <p key={i} className="text-white/80">
                    {p}
                  </p>
                ))
              ) : (
                <>
                  <p className="text-white/80">
                    With over 15 years of experience in architectural design,
                    Eng. Lujain leads Johara Architecture with a vision of
                    innovation and excellence.
                  </p>
                  <p className="text-white/80">
                    She developed a distinctive style that blends luxury with
                    functionality, focusing on meticulous attention to detail
                    and digital technologies.
                  </p>
                  <p className="text-white/80">
                    Under her leadership, Johara expanded into international
                    markets with high-end residential and commercial projects.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Right image + rotated label */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-[20rem] sm:max-w-[22rem] lg:max-w-none">
              <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden border border-white/10">
                <img
                  src={rightMain}
                  alt={`${name} — Main`}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Gradient خفيف أسفل الصورة لتباين اللابل إن ظهر على موبايل */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/40 to-transparent lg:hidden pointer-events-none" />
              </div>
            </div>

            {/* Rotated label (تظهر من lg وفوق حتى ما تقطع الشاشة الصغيرة) */}
            <span className="hidden lg:block absolute right-[-2.2rem] bottom-10 rotate-90 text-gray-400 text-xs tracking-wide">
              {name}
            </span>
          </div>
        </div>

        {/* خط فاصل خفيف */}
        {(error || !payload) && (
          <p className="mt-4 text-sm text-red-300/80">
            Note: showing fallback content (couldn’t load remote data).
          </p>
        )}
      </Container>
    </section>
  );
}
