import { useEffect, useState } from "react";
import api from "../api/api";
import Navbar from "../components/Navbar.jsx";
import MovieRow from "../components/MovieRow.jsx";

export default function Browse() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [hero, setHero] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [trendingRes, popularRes, topRatedRes] = await Promise.all([
          api.get("/movies/trending"),
          api.get("/movies/popular"),
          api.get("/movies/top_rated"),
        ]);

        const trendingMovies = trendingRes.data.results || [];
        setTrending(trendingMovies);
        setPopular(popularRes.data.results || []);
        setTopRated(topRatedRes.data.results || []);

        if (trendingMovies.length > 0) {
          setHero(trendingMovies[0]);
        }
      } catch (err) {
        console.error("Browse error:", err.message);
      }
    };
    fetchAll();
  }, []);

  const heroBg = hero?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${hero.backdrop_path}`
    : "";

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />

      {/* Hero section */}
      <section
        className="relative h-[60vh] md:h-[70vh] w-full bg-cover bg-center flex items-end"
        style={{
          backgroundImage: heroBg ? `url(${heroBg})` : "none",
          backgroundColor: heroBg ? undefined : "#111",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="relative z-10 px-6 md:px-12 pb-16 max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">
            {hero?.title || "Welcome to Netflix Clone"}
          </h1>
          <p className="text-sm md:text-base text-gray-200 line-clamp-3">
            {hero?.overview ||
              "Sign in, browse movies, and enjoy a Netflix-style experience built with React and Node."}
          </p>
        </div>
      </section>

      <main className="mt-4 md:mt-8">
        <MovieRow title="Trending Now" movies={trending} />
        <MovieRow title="Popular" movies={popular} />
        <MovieRow title="Top Rated" movies={topRated} />
      </main>
    </div>
  );
}
