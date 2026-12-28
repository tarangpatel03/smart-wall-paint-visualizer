import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { PaintTrial, Project, UpdateProjectRequest, Wall } from "@shared";

import {
  createProject,
  deleteProject,
  duplicateProject,
  getAllDesigns,
  getProject,
  getProjects,
  saveDesign,
  saveProjectWalls,
  updateProject,
  uploadRoomPhoto,
} from "../apiCalls";
import { QUERY_KEYS } from "../queryKey.constant";

interface SaveWallsVariables {
  id: string;
  walls: Wall[];
}

interface SaveDesignVariables {
  id: string;
  // Painted picture of the active trial.
  file: File;
  trials: PaintTrial[];
  activeTrialId: string;
}

interface UpdateProjectVariables extends UpdateProjectRequest {
  id: string;
}

export const useProject = (id: string) =>
  useQuery({
    queryKey: QUERY_KEYS.projects.detail(id),
    queryFn: () => getProject(id),
  });

export const useProjects = () =>
  useQuery({ queryKey: QUERY_KEYS.projects.lists(), queryFn: getProjects });

export const useAllDesigns = () =>
  useQuery({ queryKey: QUERY_KEYS.projects.admin, queryFn: getAllDesigns });

// These writes return the project, so its detail cache is filled without a refetch.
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

const useRefreshProjects = () => {
  const queryClient = useQueryClient();
  return () =>
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.projects.lists() });
};

export const useSaveDesign = () => {
  const setProjectCache = useSetProjectCache();
  const refreshProjects = useRefreshProjects();
  return useMutation({
    mutationFn: async ({ id, file, ...design }: SaveDesignVariables) => {
      const { imageUrl, imagePublicId } = await uploadRoomPhoto(file);
      return saveDesign(id, {
        ...design,
        previewUrl: imageUrl,
        previewPublicId: imagePublicId,
      });
    },
    onSuccess: (project) => {
      setProjectCache(project);
      return refreshProjects();
    },
  });
};

export const useUpdateProject = () => {
  const queryClient = useQueryClient();
  const refreshProjects = useRefreshProjects();
  return useMutation({
    mutationFn: ({ id, ...body }: UpdateProjectVariables) =>
      updateProject(id, body),
    onSuccess: ({ id }) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.projects.detail(id),
      });
      return refreshProjects();
    },
  });
};

export const useDuplicateProject = () => {
  const refreshProjects = useRefreshProjects();
  return useMutation({
    mutationFn: duplicateProject,
    onSuccess: refreshProjects,
  });
};

export const useDeleteProject = () => {
  const queryClient = useQueryClient();
  const refreshProjects = useRefreshProjects();
  return useMutation({
    mutationFn: deleteProject,
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: QUERY_KEYS.projects.detail(id) });
      return refreshProjects();
    },
  });
};
