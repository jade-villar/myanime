import type { Anime } from "@/types/anime";
import type { AnimeRecommendation } from "@/types/animeRecommendation";
import type { SearchAnime } from "@/types/searchAnime";
import type { Producer } from "@/types/producer";
import type { ProducerAnimes } from "@/types/producerAnimes";
import type { SeasonAnimes } from "@/types/seasonAnimes";
import type { SeasonNowAnimes } from "@/types/seasonNowAnimes";
import type { TopPopularAnimes } from "@/types/topPopularAnimes";
import type { TopRatedAnimes } from "@/types/topRatedAnimes";
import axios from "axios";

const TENRAI_BASE_URL = "https://api.tenrai.org/v1";

export async function getAnime(id: number) {
  const res = await axios.get<Anime>(`${TENRAI_BASE_URL}/anime/${id}/full`);
  return res.data;
}

export async function getAnimeRecommenations(id: number) {
  const res = await axios.get<AnimeRecommendation[]>(
    `${TENRAI_BASE_URL}/anime/${id}/recommendations`,
  );
  return res.data;
}

export async function getProducer(id: number) {
  const res = await axios.get<Producer>(`${TENRAI_BASE_URL}/producers/${id}`);
  return res.data;
}

export async function getProducerAnimes({
  id,
  type,
  genre,
  orderBy,
  sort,
  page,
}: {
  id: number;
  type: string;
  genre: string;
  orderBy: string;
  sort: string;
  page: string;
}) {
  const res = await axios.get<ProducerAnimes>(`${TENRAI_BASE_URL}/anime`, {
    params: {
      producers: id,
      type: type,
      genres: genre,
      order_by: orderBy,
      sort: sort,
      page: page,
      limit: 25,
    },
  });

  return res.data;
}

export async function getAnimeSearch({
  query,
  type,
  orderByPopularity,
  sortAsc,
  page,
}: {
  query: string;
  type: string;
  orderByPopularity: string;
  sortAsc: string;
  page: string;
}) {
  if (query === "") {
    return;
  }

  const res = await axios.get<SearchAnime>(`${TENRAI_BASE_URL}/anime`, {
    params: {
      sfw: true,
      q: query,
      type: type,
      order_by: orderByPopularity,
      sort: sortAsc,
      page: page,
      limit: 10,
    },
  });

  return res.data;
}

export async function getTopRatedAnimes({
  type,
  genre,
  sort = "desc",
  page,
}: {
  type: string;
  genre: string;
  sort: string;
  page: string;
}) {
  const res = await axios.get<TopRatedAnimes>(`${TENRAI_BASE_URL}/anime`, {
    params: {
      sfw: true,
      type: type,
      order_by: "score",
      max_score: 10,
      min_score: 0.001,
      genres: genre,
      sort: sort,
      page: page,
      limit: 10,
    },
  });

  return res.data;
}

export async function getTopPopularAnimes({
  startDate,
  endDate,
  type,
  genre,
  sort = "asc",
  page,
}: {
  startDate: string;
  endDate: string;
  type: string;
  genre: string;
  sort: string;
  page: string;
}) {
  let finalStartDate = "";
  let finalEndDate = "";

  if (startDate) finalStartDate = `${startDate}-01-01`;
  if (endDate) finalEndDate = `${endDate}-06-30`;

  const res = await axios.get<TopPopularAnimes>(`${TENRAI_BASE_URL}/anime`, {
    params: {
      sfw: true,
      order_by: "popularity",
      start_date: finalStartDate,
      end_date: finalEndDate,
      type: type,
      genres: genre,
      sort: sort,
      page: page,
      limit: 25,
    },
  });

  return res.data;
}

export async function getSeasonNow({
  filter,
  page,
}: {
  filter: string;
  page: number;
}) {
  const res = await axios.get<SeasonNowAnimes>(
    `${TENRAI_BASE_URL}/seasons/now`,
    {
      params: {
        sfw: true,
        continuing: true,
        filter: filter,
        page: page,
        limit: 25,
      },
    },
  );

  return res.data;
}

export async function getSeasonAnimes({
  year,
  season,
  type,
  page,
}: {
  year: string | number;
  season: string;
  type: string;
  page: string;
}) {
  const res = await axios.get<SeasonAnimes>(
    `${TENRAI_BASE_URL}/seasons/${year}/${season}`,
    {
      params: {
        sfw: true,
        filter: type,
        page: page,
        limit: 25,
      },
    },
  );

  return res.data;
}
