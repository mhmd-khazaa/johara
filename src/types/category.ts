export type CategoryItem = {
  id: number;
  name: string;
  image?: string | null | any;
};

export type CategoryProject = {
  id: number;
  name: string;
  location: string;
  mainImage?: string | null | any;
};

export type CategoryResponse = { data: CategoryItem[] };
export type CategoryProjectResponse = { data: CategoryProject[] };
