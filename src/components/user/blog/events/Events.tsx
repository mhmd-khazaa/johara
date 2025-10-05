// components/home/EventSpotlightSwiper.tsx
import React, { useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "../../../common/Container";
import { useFetchEvents } from "../../../../hooks/blog/useBlog"; // عدّل المسار إذا لزم

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow, Keyboard, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='1000' height='750'><rect width='100%' height='100%' fill='#0b0b0b'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#666' font-family='sans-serif' font-size='22'>No Image</text></svg>`
  );

// d/m/Y → "May 22, 2020"
function formatDMY(dmy?: string) {
  if (!dmy) return "";
  const [d, m, y] = dmy.split(/[/-]/).map((v) => parseInt(v));
  if (!d || !m || !y) return dmy;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
// YYYY-MM-DD → localized
function formatISO(iso?: string) {
  if (!iso) return "";
  const date = new Date(iso);
  return isNaN(+date)
    ? iso
    : date.toLocaleDateString(undefined, {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
}

type Card =
  | {
      type: "event";
      id: number;
      title: string;
      desc?: string;
      date?: string;
      image?: string;
    }
  | {
      type: "project";
      id: number;
      title: string;
      desc?: string;
      date?: string;
      location?: string;
      image?: string;
    };

export default function EventSpotlightSwiper() {
  const navigate = useNavigate();
  const { data, isLoading, error } = useFetchEvents(); // يرجّع { success, event, projects }
  const event = data?.event;
  const projects = data?.projects ?? [];

  // حوّل الداتا إلى بطاقات مرتبة: أولاً الحدث ثم المشاريع
  const cards: Card[] = useMemo(() => {
    const arr: Card[] = [];
    if (event) {
      arr.push({
        type: "event",
        id: event.id,
        title: event.location ?? "Event",
        desc: event.description,
        date: event.date,
        image: event.image,
      });
    }
    projects.slice(0, 8).forEach((p: any) =>
      arr.push({
        type: "project",
        id: p.id,
        title: p.name,
        desc: p.main_description,
        date: p.date,
        location: p.location,
        image: p.mainImage,
      })
    );
    return arr.length
      ? arr
      : [
          {
            type: "event",
            id: 0,
            title: "—",
            desc: "—",
            date: "",
            image: PLACEHOLDER,
          },
          {
            type: "project",
            id: 1,
            title: "—",
            desc: "—",
            date: "",
            location: "",
            image: PLACEHOLDER,
          },
        ];
  }, [event, projects]);

  // الحالة المختارة (تتغير بالنقر/السحب)
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = cards[Math.min(selectedIndex, cards.length - 1)];
  const swiperRef = useRef<any>(null);

  const goTo = (idx: number) => {
    setSelectedIndex(idx);
    swiperRef.current?.slideTo(idx);
  };

  return (
    <section className=" text-white   mt-24">
      <Container>
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Dynamic text bound to selected card */}
          <div className="lg:col-span-6">
            {isLoading ? (
              <div className="space-y-4 animate-pulse">
                <div className="h-10 w-3/4 bg-white/10 rounded" />
                <div className="h-4 w-5/6 bg-white/10 rounded" />
              </div>
            ) : error ? (
              <p className="text-red-300/80">Failed to load event.</p>
            ) : (
              <>
                <h3 className="text-3xl sm:text-4xl font-semibold leading-tight">
                  {selected.type === "event" ? (
                    <>
                      {selected.title} <span className="text-white/70">|</span>{" "}
                      {formatDMY(selected.date)}
                    </>
                  ) : (
                    selected.title
                  )}
                </h3>

                {/* Subtitle للمشاريع: الموقع والتاريخ */}
                {selected.type === "project" && (
                  <p className="mt-3 text-white/70">
                    {selected.location}
                    {selected.location && selected.date ? " | " : ""}
                    {formatISO(selected.date)}
                  </p>
                )}

                <p className="mt-6 max-w-prose text-white/70">
                  {selected.desc ||
                    (selected.type === "event"
                      ? "Attending an architecture seminar on modern urban design."
                      : "A featured project from our recent portfolio.")}
                </p>
              </>
            )}
          </div>

          {/* Right: Swiper — clicking a slide updates the left panel */}
          <div className="lg:col-span-6">
            <Swiper
              modules={[Navigation, EffectCoverflow, Keyboard, A11y]}
              effect="coverflow"
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 140,
                modifier: 1.15,
                slideShadows: false,
              }}
              centeredSlides
              slidesPerView="auto"
              spaceBetween={24}
              //   navigation
              keyboard
              onSwiper={(sw) => (swiperRef.current = sw)}
              onSlideChange={(sw) => setSelectedIndex(sw.activeIndex)}
              className="max-w-[560px] mx-auto"
              breakpoints={{
                320: { spaceBetween: 12 },
                640: { spaceBetween: 18 },
                1024: { spaceBetween: 24 },
              }}
            >
              {cards.map((c, i) => (
                <SwiperSlide
                  key={`${c.type}-${c.id}-${i}`}
                  className="!w-[220px] sm:!w-[240px] lg:!w-[260px]"
                >
                  <button
                    onClick={() => goTo(i)}
                    className="relative block h-[300px] sm:h-[330px] lg:h-[360px] rounded-lg overflow-hidden ring-2 ring-white shadow-[0_25px_45px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
                    aria-label={`Open ${c.type} ${c.title}`}
                  >
                    <img
                      src={c.image || PLACEHOLDER}
                      alt={`${c.type} ${c.title}`}
                      className="w-full h-full object-cover"
                      loading={i > 0 ? "lazy" : "eager"}
                    />
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </Container>
    </section>
  );
}
