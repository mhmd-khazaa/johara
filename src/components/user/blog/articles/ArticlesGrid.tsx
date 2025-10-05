// components/blog/ArticlesGrid.tsx
import React, { useMemo, useState } from "react";
import { useFetchArticle } from "../../../../hooks/blog/useBlog";
import PaginationProject from "../../../common/Pagination/Pagination";
import { Link } from "react-router-dom";
import MainText from "../../../common/mainText/MainText";

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='#0b0b0b'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#666' font-family='sans-serif' font-size='18'>No Image</text></svg>`
  );

const clean = (s?: string) => (s ? s.replace(/\s+/g, " ").trim() : "");

export default function ArticlesGrid() {
  const [page, setPage] = useState(1);

  const perPage = 6;
  const { data, isLoading, isFetching, error } = useFetchArticle(page, perPage);

  const apiPage = data?.articles;
  const totalPages = Number(apiPage?.last_page) || 1;
  const currentPage = Number(apiPage?.current_page) || page;

  const items = useMemo(() => {
    const rows = apiPage?.data ?? [];
    return rows.map((a: any) => ({
      id: a.id,
      title: a.title,
      image: a.image || PLACEHOLDER,
      excerpt: clean(a.description) || "",
    }));
  }, [apiPage]);

  const onPageChange = (p: number) => {
    if (p < 1 || p > totalPages || p === currentPage) return;
    setPage(p);
    document
      .getElementById("articles-grid-top")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className=" text-white" id="articles-grid-top">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <MainText name="Article" />

        {error && (
          <p className="mb-6 rounded-md border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-200">
            Failed to load articles.
          </p>
        )}

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: perPage }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="relative overflow-hidden rounded-lg">
                    <div className="h-56 w-full bg-white/10" />
                  </div>
                  <div className="mt-4 h-5 w-3/4 rounded bg-white/10" />
                  <div className="mt-3 h-4 w-full rounded bg-white/10" />
                  <div className="mt-2 h-4 w-5/6 rounded bg-white/10" />
                </div>
              ))
            : items.map((item: any) => (
                <div key={item.id} className="group block">
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src={item.image || PLACEHOLDER}
                      alt={item.title}
                      className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <span className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
                  </div>

                  <div className="mt-4">
                    <h3 className="text-lg font-semibold leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm text-neutral-300 line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>
                </div>
              ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-10">
            <PaginationProject
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={onPageChange}
            />
          </div>
        )}
      </div>
    </section>
  );
}
