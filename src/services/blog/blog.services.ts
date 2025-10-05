import { _axios } from "../../config/api/http-config";
// import type { ITeamMember, TeamListResponse } from "../../types/about";

export const _BlogApi = {
  getCeo: async (): Promise<any> => {
    const res = await _axios.get<any>("/blog/ceo");
    return res.data;
  },

  getArticle: async (page = 1, perPage = 12): Promise<any> => {
    const res = await _axios.get<any>(`/blog/articles`, {
      params: { page, per_page: perPage },
    });
    return res.data;
  },

  getEvents: async (): Promise<any> => {
    const res = await _axios.get<any>("/blog/events");
    return res.data;
  },
};
