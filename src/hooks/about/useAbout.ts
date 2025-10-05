import { useQuery } from "@tanstack/react-query";
import { _AboutTeamApi } from "../../services/about/about.services";

export const useFetchTeam = () => {
  return useQuery({
    queryKey: ["team"],
    queryFn: () => _AboutTeamApi.getTeam(),
  });
};
