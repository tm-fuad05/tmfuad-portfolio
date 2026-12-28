import { apiClient } from "@/lib/axios";
import { ProjectItem } from "@/types/project";
import { useQuery } from "@tanstack/react-query";

export type { ProjectItem };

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
