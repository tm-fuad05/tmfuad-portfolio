export interface ProjectItem {
  _id?: string;
  displayOrder: number;
  image: string;
  title: string;
  description: string;
  processing?: boolean;
  tags: string[];
  date: string;
  live: string;
  githubClient: string;
  githubServer?: string;
}
