import type { Anime } from "./anime";

export type TopPopularAnimes = {
  pagination: Pagination;
  data: Anime[];
};

export type Pagination = {
  last_visible_page: number;
  has_next_page: boolean;
  current_page: number;
  items: Items;
};

export type Items = {
  count: number;
  total: number;
  per_page: number;
};
