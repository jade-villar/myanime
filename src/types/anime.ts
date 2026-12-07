export type Anime = {
  mal_id: number;
  url: string;
  images: Images;
  trailer: Trailer;
  title: string;
  title_english: string;
  title_japanese: string;
  title_synonyms: string[];
  type: string;
  source: string;
  episodes: number;
  status: string;
  aired: Aired;
  duration: string;
  rating: string;
  score: number;
  rank: number;
  popularity: number;
  favorites: number;
  synopsis: string;
  season: string;
  year: number;
  producers: Producer[];
  licensors: Licensor[];
  studios: Studio[];
  genres: Genre[];
  demographics: Demographic[];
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

export type Trailer = {
  embed_url: string;
};

export type Aired = {
  string: string;
};

export type Producer = {
  mal_id: number;
  type: string;
  name: string;
  url: string;
};

export type Licensor = {
  mal_id: number;
  type: string;
  name: string;
  url: string;
};

export type Studio = {
  mal_id: number;
  type: string;
  name: string;
  url: string;
};

export type Genre = {
  mal_id: number;
  type: string;
  name: string;
  url: string;
};

export type Demographic = {
  mal_id: number;
  type: string;
  name: string;
  url: string;
};
