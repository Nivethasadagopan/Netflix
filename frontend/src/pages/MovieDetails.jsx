import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import Navbar from "../components/Navbar.jsx";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await api.get(`/movies/${id}`);
        setMovie(res.data);
      } catch (err) {
        console.error("Movie details error:", err.message);
      }
    };
    fetchMovie();
  }, [id]);

  if (!movie) {
    return (
      <div className="bg-black min-h-screen text-white">
        <Navbar />
        <div className="pt-24 px-8">Loading...</div>
      </div>
    );
  }

  const bg = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "";

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <div
        className="pt-24 min-h-[60vh] bg-cover bg-center flex items-end"
        style={{
          backgroundImage: bg ? `url(${bg})` : "none",
          backgroundColor: bg ? undefined : "#111",
        }}
      >
        <div className="w-full bg-gradient-to-t from-black via-black/70 to-transparent px-8 py-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {movie.title}
          </h1>
          <p className="text-sm md:text-base text-gray-200 max-w-2xl">
            {movie.overview}
          </p>
          <p className="mt-4 text-sm text-gray-300">
            Rating: {movie.vote_average} | Release: {movie.release_date}
          </p>
        </div>
      </div>
    </div>
  );
}
