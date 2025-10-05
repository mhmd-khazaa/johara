import { useQuery } from "@tanstack/react-query";
import { _CategoryApi } from "../../services/category/category.services";

export const useFetchCategory = () => {
  return useQuery({
    queryKey: ["category"],
    queryFn: () => _CategoryApi.getCategory(),
  });
};

export const useFetchCategoryProject = (categoryId?: number) =>
  useQuery({
    queryKey: ["categoryProject", categoryId],
    queryFn: () => _CategoryApi.getCategoryProject(categoryId!),
    enabled: typeof categoryId === "number",
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
