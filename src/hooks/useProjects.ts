import { apiClient } from "@/lib/axios";
import { ProjectCard } from "@/data/projectData";
import { useQuery } from "@tanstack/react-query";

export interface ProjectItem extends ProjectCard {
  _id?: string;
}

export default function useProjects() {
  const {
    isPending,
    error,
    data: projects,
  } = useQuery<ProjectItem[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const res = await apiClient.get("/api/projects");
      return res.data.data;
    },
  });
  return { isPending, error, projects };
}
