import { _axios } from "../../config/api/http-config";
import type { ITeamMember, TeamListResponse } from "../../types/about";

export const _AboutTeamApi = {
  getTeam: async (): Promise<ITeamMember[]> => {
    const res = await _axios.get<TeamListResponse>("/about/team");
    return res.data.data;
  },
};
