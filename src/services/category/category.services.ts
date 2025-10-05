import { _axios } from "../../config/api/http-config";
import type {
  CategoryItem,
  CategoryProject,
  CategoryProjectResponse,
  CategoryResponse,
} from "../../types/category";

export const _CategoryApi = {
  getCategory: async (): Promise<CategoryItem[]> => {
    const res = await _axios.get<CategoryResponse>("/category");
    return res.data.data;
  },

  async getCategoryProject(categoryId: number): Promise<CategoryProject> {
    const res = await _axios.get<CategoryProjectResponse>(
      `/category/${categoryId}`
    );
    return res.data.data;
  },
};
