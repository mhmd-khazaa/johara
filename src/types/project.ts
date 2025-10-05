// export type ProjectItem = {
//   id: number;
//   name: string;
//   image?: string | null | any;
// };

// export type AllProjectResponse = { data: ProjectItem[] };
// types/project.ts
export type ProjectImage = { url: string };

export type ProjectItem = {
  id: number;
  name: string;
  main_description: string;
  second_description: string;
  third_description: string;
  date: string;
  location: string;
  contractor: string;
  category_name: string;
  image?: string | null | any;
  details: { title: string; text: string }[];
  mainImage?: string | null;
  images: {
    exterior?: ProjectImage[];
    interior?: ProjectImage[];
  };
};

export type AllProjectResponse = { data: ProjectItem[] };

export type RecommendedItem = {
  id: number;
  name: string;
  location: string;
  mainImage?: string | null;
};

export type ProjectShowResponse = {
  status: "success";
  project: ProjectItem;
  recommended: RecommendedItem[];
};
