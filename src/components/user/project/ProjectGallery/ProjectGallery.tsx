import { useState, useMemo, useEffect } from "react";
import Container from "../../../common/Container";
import MainText from "../../../common/mainText/MainText";
import PaginationProject from "../../../common/Pagination/Pagination";
import { useFetchCategoryProject } from "../../../../hooks/category/useCategory";
import { useCategoryStore } from "../../../../store/useCategoryStore";
import { useFetchAllProject } from "../../../../hooks/project/useProject";
import { useNavigate } from "react-router-dom";

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1600&auto=format&fit=crop";

const PAGE_SIZE = 9;

export default function ProjectGallery() {
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();

  const setSelectedCategoryId = useCategoryStore(
    (s) => s.setSelectedCategoryId
  );
  const setShowAll = useCategoryStore((s) => s.setShowAll);
  const showAll = useCategoryStore((s) => s.showAll);
  const selectedCategoryId = useCategoryStore((s) => s.selectedCategoryId);

  const { data, isLoading, isError } = useFetchCategoryProject(
    showAll ? undefined : selectedCategoryId
  );

  const { data: allProject, isLoading: loadingAll } =
    useFetchAllProject(showAll);

  const items = useMemo(() => {
    if (showAll) return allProject ?? [];
    return data?.projects ?? [];
  }, [showAll, allProject, data]);

  const loading = showAll ? loadingAll : isLoading;
  const error = !showAll && isError;

  const totalPages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
  const pagedItems = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return items.slice(start, start + PAGE_SIZE);
  }, [items, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [showAll, selectedCategoryId]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [totalPages, currentPage]);

  return (
    <Container>
      <section className="my-22 ">
        <div className="container mx-auto px-4">
          <MainText name="Projects" />

          {!showAll && !selectedCategoryId && (
            <p className="text-center text-sm text-gray-400 mt-3">
              اختر تصنيف من القائمة لعرض المشاريع 👆 أو اختر All لعرض الكل
            </p>
          )}

          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: PAGE_SIZE }).map((_, i) => (
                <div
                  key={i}
                  className="h-64 md:h-72 rounded-2xl bg-gray-800/30 animate-pulse"
                />
              ))}
            </div>
          )}

          {error && (
            <p className="text-center text-red-400 mt-6">
              صار خطأ أثناء جلب المشاريع. جرّب لاحقًا.
            </p>
          )}

          {!loading && !error && (showAll || !!selectedCategoryId) && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {pagedItems.map((p: any) => (
                  <ProjectCard
                    key={p.id}
                    title={p.name}
                    location={p.location}
                    imgSrc={
                      p.mainImage ||
                      p.images?.exterior?.[0]?.url ||
                      FALLBACK_IMG
                    }
                    onClick={() => navigate(`/project/details/${p.id}`)}
                  />
                ))}
              </div>

              <PaginationProject
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => setCurrentPage(page)}
              />
            </>
          )}
        </div>
      </section>
    </Container>
  );
}

export function ProjectCard({
  title,
  location,
  imgSrc,
  onClick,
}: {
  title: string;
  location?: string;
  imgSrc: string;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="relative group overflow-hidden rounded-2xl shadow-lg hover:cursor-pointer"
      role="button"
      onKeyDown={(e) => e.key === "Enter" && onClick?.()}
      tabIndex={0}
    >
      <img
        src={imgSrc}
        alt={title}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="w-full h-64 md:h-72 object-cover transform transition-transform duration-500 group-hover:scale-105"
        onError={(e) =>
          ((e.currentTarget as HTMLImageElement).src = FALLBACK_IMG)
        }
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/55 transition-colors duration-300" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white px-4 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <h3 className="text-2xl md:text-3xl font-semibold drop-shadow">
            {title}
          </h3>
          {location && (
            <p className="mt-2 text-sm md:text-base opacity-95">{location}</p>
          )}
        </div>
      </div>
    </div>
  );
}
