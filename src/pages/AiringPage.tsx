import { useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { useInView } from "react-intersection-observer";
import { getSeasonNow } from "@/services/jikan";
import type { Anime } from "@/types/anime";
import ContentHeader from "../components/PageContent/ContentHeader";
import AnimeGrid from "../components/PageContent/AnimeGrid";
import TypeFilter from "../components/Filters/TypeFilter";
import LoadingGrid from "../components/Loading/LoadingGrid";
import Toast from "../components/Toast/Toast";
import "./AiringPage.css";

function AiringPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get("filter") ?? "";

  const seasonNowAnimes = useInfiniteQuery({
    queryKey: ["GET_SEASON_NOW_ANIMES", filter],
    queryFn: ({ pageParam }) => getSeasonNow({ filter, page: pageParam }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.pagination?.has_next_page ? lastPageParam + 1 : undefined,
  });

  const animes: Anime[] =
    seasonNowAnimes.data?.pages.flatMap((page) => page.data) ?? [];

  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && seasonNowAnimes.hasNextPage) {
      seasonNowAnimes.fetchNextPage();
    }
  }, [inView, seasonNowAnimes]);

  return (
    <main className="airing-page">
      <ContentHeader
        title="Airing Animes"
        filters={
          <TypeFilter filter={filter} setSearchParams={setSearchParams} />
        }
      />

      {seasonNowAnimes.isPending ? (
        <LoadingGrid />
      ) : (
        <>
          <AnimeGrid items={animes} />
          <div ref={ref}></div>
        </>
      )}

      {seasonNowAnimes.isError && (
        <Toast message={seasonNowAnimes.error.message} />
      )}
    </main>
  );
}

export default AiringPage;
