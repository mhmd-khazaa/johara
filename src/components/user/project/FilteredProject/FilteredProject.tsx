import React, { useMemo } from "react";
import MainText from "../../../common/mainText/MainText";
import Container from "../../../common/Container";
import { useFetchCategory } from "../../../../hooks/category/useCategory";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, A11y } from "swiper/modules";
import { useCategoryStore } from "../../../../store/useCategoryStore";

export type CategoryItem = { id: number; name: string; image?: string | null };
export type CategoryResponse = CategoryItem[];

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop";

export default function FilteredProject() {
  const { data, isLoading, isError } = useFetchCategory() as {
    data?: CategoryResponse;
    isLoading?: boolean;
    isError?: boolean;
  };

  const setSelectedCategoryId = useCategoryStore(
    (s) => s.setSelectedCategoryId
  );
  const setShowAll = useCategoryStore((s) => s.setShowAll);
  const showAll = useCategoryStore((s) => s.showAll);
  const selectedCategoryId = useCategoryStore((s) => s.selectedCategoryId);

  const items: CategoryItem[] = useMemo(() => data ?? [], [data]);
  const shouldUseSlider = items.length > 3;

  if (isLoading) {
    return (
      <Container>
        <div className="mt-22">
          <MainText name="Our Project" />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 max-w-6xl w-full mx-auto">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-64 md:h-80 bg-gray-200 animate-pulse" />
            ))}
          </div>
        </div>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container>
        <div className="mt-22">
          <MainText name="Our Project" />
          <p className="text-red-600 text-center mt-6">
            صار خطأ أثناء جلب البيانات.
          </p>
        </div>
      </Container>
    );
  }

  const AllTile = (
    <CategoryTile
      key="__all__"
      title="All"
      active={showAll}
      onClick={() => {
        if (!showAll) setShowAll(true);
      }}
    />
  );

  const renderTile = (cat: CategoryItem) => (
    <CategoryTile
      key={cat.id}
      title={cat.name}
      image={cat.image}
      active={!showAll && selectedCategoryId === cat.id}
      onClick={() => {
        if (selectedCategoryId !== cat.id) setSelectedCategoryId(cat.id);
      }}
    />
  );

  return (
    <Container>
      <div className="mt-22">
        <MainText name="Our Project" />

        {!shouldUseSlider ? (
          <div className="flex items-center justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-4 max-w-6xl w-full">
              {AllTile}
              {items.map(renderTile)}
            </div>
          </div>
        ) : (
          <div className="p-4">
            <Swiper
              modules={[Navigation, Pagination, Autoplay, A11y]}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              spaceBetween={16}
              breakpoints={{
                0: { slidesPerView: 1.05 },
                480: { slidesPerView: 1.5 },
                640: { slidesPerView: 2.1 },
                768: { slidesPerView: 2.5 },
                1024: { slidesPerView: 3.2 },
                1280: { slidesPerView: 3.5 },
              }}
            >
              <SwiperSlide>{AllTile}</SwiperSlide>
              {items.map((cat) => (
                <SwiperSlide key={cat.id}>{renderTile(cat)}</SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </Container>
  );
}

function CategoryTile({
  title,
  image,
  onClick,
  active,
}: {
  title: string;
  image?: string | null;
  onClick?: () => void;
  active?: boolean;
}) {
  const src = image || FALLBACK_IMG;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      className={`relative group h-64 md:h-80 cursor-pointer overflow-hidden shadow-lg rounded-2xl ${
        active ? "ring-2 ring-[#ACC1AB]" : ""
      }`}
    >
      {image ? (
        <img
          src={src}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
          onError={(e) =>
            ((e.currentTarget as HTMLImageElement).src = FALLBACK_IMG)
          }
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-zinc-700 to-zinc-900" />
      )}

      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/30 transition duration-500 flex items-center justify-center">
        <h3 className="text-white text-lg font-medium">{title}</h3>
      </div>
    </div>
  );
}
