export type Producer = {
  mal_id: number;
  url: string;
  titles: Title[];
  images: Images;
  favorites: number;
  established: string;
  about: string;
  count: number;
};

export type Title = {
  type: string;
  title: string;
};

export type Images = {
  jpg: Jpg;
};

export type Jpg = {
  image_url: string;
};
