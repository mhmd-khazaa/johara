import { useQuery } from "@tanstack/react-query";
import { _BlogApi } from "../../services/blog/blog.services";

export const useFetchBlog = () => {
  return useQuery({
    queryKey: ["blog"],
    queryFn: () => _BlogApi.getCeo(),
  });
};

export const useFetchArticle = (page = 1, perPage = 12) => {
  return useQuery({
    queryKey: ["articles", page, perPage],
    queryFn: () => _BlogApi.getArticle(page, perPage),
    staleTime: 60_000,
  });
};

export const useFetchEvents = () => {
  return useQuery({
    queryKey: ["events"],
    queryFn: () => _BlogApi.getEvents(),
  });
};
