export interface Pet {
  title: string;
  description: string;
  url: string;
  created: Date;
  id: string;
}

export type SortOption =
  | "name-asc"
  | "name-desc"
  | "data-newest"
  | "data-oldest";
