import { useQuery } from "@tanstack/react-query";
import { _ProjectApi } from "../../services/project/project.services";
import type { ProjectShowResponse } from "../../types/project";

export const useFetchAllProject = (enabled = false) =>
  useQuery({
    queryKey: ["allProjects"],
    queryFn: () => _ProjectApi.getAllProject(),
    enabled,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

export const useFetchShowProject = (id?: number) =>
  useQuery<ProjectShowResponse>({
    queryKey: ["showProject", id],
    queryFn: () => _ProjectApi.getShowProject(id!),
    enabled: typeof id === "number",
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
