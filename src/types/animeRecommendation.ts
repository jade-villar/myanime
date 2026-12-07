export type AnimeRecommendation = {
  entry: Entry;
  url: string;
  votes: number;
};

export type Entry = {
  mal_id: number;
  url: string;
  images: Images;
  title: string;
};

export type Images = {
  jpg: Jpg;
  webp: Webp;
};

export type Jpg = {
  image_url: string;
  small_image_url: string;
  large_image_url: string;
};

export type Webp = {
  image_url: string;
  small_image_url: string;
  large_image_url: string;
};
