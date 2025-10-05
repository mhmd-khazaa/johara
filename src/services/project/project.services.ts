import { _axios } from "../../config/api/http-config";
import type {
  AllProjectResponse,
  ProjectItem,
  ProjectShowResponse,
} from "../../types/project";

export const _ProjectApi = {
  getAllProject: async (): Promise<ProjectItem[]> => {
    const res = await _axios.get<AllProjectResponse>("/projects");
    return res.data.data;
  },

  getShowProject: async (id: number): Promise<ProjectShowResponse> => {
    const res = await _axios.get<ProjectShowResponse>(`/projects/${id}`);
    return res.data;
  },
};
