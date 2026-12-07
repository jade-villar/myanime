import { useQuery } from "@tanstack/react-query";
import {
  getSeasonAnimes,
  getSeasonNow,
  getTopPopularAnimes,
  getTopRatedAnimes,
} from "@/services/jikan";
import getSeason from "@/utils/getSeason";
import Hero from "../components/HomePage/Hero";
import ContentHeader from "../components/PageContent/ContentHeader";
import AnimeGrid from "../components/PageContent/AnimeGrid";
import LoadingGrid from "../components/Loading/LoadingGrid";
import Toast from "../components/Toast/Toast";
import "./HomePage.css";

function HomePage() {
  const topRatedAnimes = useQuery({
    queryKey: ["GET_TOP_RATED_ANIMES"],
    queryFn: () =>
      getTopRatedAnimes({ type: "", genre: "", sort: "desc", page: "1" }),
  });

  const seasonNowAnimes = useQuery({
    queryKey: ["GET_SEASON_NOW_ANIMES"],
    queryFn: () => getSeasonNow({ type: "", page: "1" }),
  });

  const seasonUpcomingAnimes = useQuery({
    queryKey: ["GET_SEASON_UPCOMING_ANIMES"],
    queryFn: () =>
      getSeasonAnimes({
        year: getSeason().next.year,
        season: getSeason().next.season,
        type: "",
        page: "1",
      }),
  });

  const topPopularAnimes = useQuery({
    queryKey: ["GET_TOP_POPULAR_ANIMES"],
    queryFn: () =>
      getTopPopularAnimes({
        startDate: "",
        endDate: "",
        type: "",
        genre: "",
        sort: "asc",
        page: "1",
      }),
  });

  return (
    <main className="home-page">
      <Hero />

      <section className="home-page__content">
        <ContentHeader title="Top Rated" link="/top-rated" />

        {topRatedAnimes.isPending ? (
          <LoadingGrid />
        ) : topRatedAnimes.isError ? (
          <Toast message={topRatedAnimes.error.message} />
        ) : (
          <AnimeGrid items={topRatedAnimes.data?.data} />
        )}
      </section>

      <section className="home-page__content">
        <ContentHeader title="Airing this Season" link="/airing" />

        {seasonNowAnimes.isError ? (
          <Toast message={seasonNowAnimes.error.message} />
        ) : seasonNowAnimes.isPending ? (
          <LoadingGrid />
        ) : (
          <AnimeGrid items={seasonNowAnimes.data?.data} />
        )}
      </section>

      <section className="home-page__content">
        <ContentHeader title="Upcoming Next Season" link="/animes" />

        {seasonUpcomingAnimes.isError ? (
          <Toast message={seasonUpcomingAnimes.error.message} />
        ) : seasonUpcomingAnimes.isPending ? (
          <LoadingGrid />
        ) : (
          <AnimeGrid items={seasonUpcomingAnimes.data?.data} />
        )}
      </section>

      <section className="home-page__content">
        <ContentHeader title="Popular All Time" link="/popular" />
        {topPopularAnimes.isError ? (
          <Toast message={topPopularAnimes.error.message} />
        ) : topPopularAnimes.isPending ? (
          <LoadingGrid />
        ) : (
          <AnimeGrid items={topPopularAnimes.data?.data} />
        )}
      </section>

      <section className="home-page__bg"></section>
    </main>
  );
}

export default HomePage;
