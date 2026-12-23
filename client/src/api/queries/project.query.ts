import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Project, Wall } from "@shared";

import { createProject, getProject, saveProjectWalls } from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

interface SaveWallsVariables {
  id: string;
  walls: Wall[];
}

export const useProject = (id: string) =>
  useQuery({
    queryKey: QUERY_KEYS.projects.detail(id),
    queryFn: () => getProject(id),
  });

// Both writes return the project, so its detail cache is filled without a refetch.
const useSetProjectCache = () => {
  const queryClient = useQueryClient();
  return (project: Project) =>
    queryClient.setQueryData(QUERY_KEYS.projects.detail(project.id), project);
};

export const useCreateProject = () => {
  const setProjectCache = useSetProjectCache();
  return useMutation({ mutationFn: createProject, onSuccess: setProjectCache });
};

export const useSaveProjectWalls = () => {
  const setProjectCache = useSetProjectCache();
  return useMutation({
    mutationFn: ({ id, walls }: SaveWallsVariables) =>
      saveProjectWalls(id, walls),
    onSuccess: setProjectCache,
  });
};
