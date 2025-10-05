// import React from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Navigation, Mousewheel } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/navigation";

// type Props = {
//   images: string[];
//   selectedImage: string;
//   onSelect: (src: string) => void;
// };

// const ImageGallery: React.FC<Props> = ({ images, selectedImage, onSelect }) => {
//   return (
//     <div className="md:max-h-[640px]">
//       <Swiper
//         direction="vertical"
//         spaceBetween={12}
//         slidesPerView={6}
//         mousewheel
//         navigation
//         modules={[Navigation, Mousewheel]}
//         className="h-[640px] pr-1"
//       >
//         {images.map((src, i) => (
//           <SwiperSlide key={src + i}>
//             <button
//               className={`relative rounded-md overflow-hidden border transition block
//                 ${
//                   selectedImage === src
//                     ? "border-white/70"
//                     : "border-white/10 hover:border-white/30"
//                 }`}
//               onClick={() => onSelect(src)}
//               aria-label={`thumbnail ${i + 1}`}
//             >
//               <img
//                 src={src}
//                 alt={`thumbnail ${i + 1}`}
//                 className="block w-24 h-24 md:w-full md:h-28 object-cover"
//                 loading={i > 2 ? "lazy" : "eager"}
//               />
//             </button>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default ImageGallery;

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Mousewheel, Keyboard, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

type Props = {
  images: string[];
  selectedImage: string;
  onSelect: (src: string) => void;
};

const ImageGallery: React.FC<Props> = ({ images, selectedImage, onSelect }) => {
  if (!images?.length) return null;

  return (
    <div className="lg:sticky lg:top-24">
      {/* موبايل/تابلت: أفقي */}
      <div className="lg:hidden">
        <Swiper
          direction="horizontal"
          spaceBetween={10}
          slidesPerView={4}
          keyboard
          navigation
          modules={[Navigation, Keyboard, A11y]}
          className="w-full"
          breakpoints={{
            360: { slidesPerView: 4 },
            420: { slidesPerView: 5 },
            640: { slidesPerView: 6 },
          }}
        >
          {images.map((src, i) => (
            <SwiperSlide key={src + i}>
              <button
                onClick={() => onSelect(src)}
                className={[
                  "relative w-20 h-20 rounded-md overflow-hidden border transition",
                  selectedImage === src
                    ? "border-white/70"
                    : "border-white/10 hover:border-white/30",
                ].join(" ")}
                aria-label={`Thumbnail ${i + 1}`}
                aria-pressed={selectedImage === src}
              >
                <img
                  src={src}
                  alt={`Thumbnail ${i + 1}`}
                  className="w-full h-full object-cover"
                  loading={i > 2 ? "lazy" : "eager"}
                />
                <span
                  className={[
                    "absolute inset-0 transition",
                    selectedImage === src ? "opacity-0" : "opacity-40 bg-black",
                  ].join(" ")}
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* لابتوب/دسكتوب: عمودي بنفس ستايل الصورة参考 */}
      <div className="hidden lg:block">
        <Swiper
          direction="vertical"
          spaceBetween={16}
          slidesPerView={"auto"} // حتى كل سلّايد يكون ارتفاعه محتوى فقط
          mousewheel
          keyboard
          navigation
          modules={[Navigation, Mousewheel, Keyboard, A11y]}
          className="pr-1"
          style={{ maxHeight: "70vh" }}
        >
          {images.map((src, i) => (
            <SwiperSlide key={src + i} style={{ height: "auto" }}>
              <button
                onClick={() => onSelect(src)}
                className={[
                  "relative block w-[94px] h-[94px] rounded-md overflow-hidden border transition",
                  selectedImage === src
                    ? "border-white/70"
                    : "border-white/10 hover:border-white/30",
                ].join(" ")}
                aria-label={`Thumbnail ${i + 1}`}
                aria-pressed={selectedImage === src}
              >
                <img
                  src={src}
                  alt={`Thumbnail ${i + 1}`}
                  className="w-full h-full object-cover"
                  loading={i > 2 ? "lazy" : "eager"}
                />
                {/* تعتيم الخامل لتطابق المعاينة */}
                <span
                  className={[
                    "absolute inset-0 transition",
                    selectedImage === src ? "opacity-0" : "opacity-60 bg-black",
                  ].join(" ")}
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ImageGallery;
