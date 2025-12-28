import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import Navbar from "../components/Navbar.jsx";
import MovieRow from "../components/MovieRow.jsx";

export default function GenrePage() {
  const { id } = useParams();
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchGenre = async () => {
      try {
        const res = await api.get(`/genres/${id}/movies`);
        setMovies(res.data.results || []);
      } catch (err) {
        console.error("Genre page error:", err.message);
      }
    };
    fetchGenre();
  }, [id]);

  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <div className="pt-24">
        <MovieRow title="Genre Movies" movies={movies} />
      </div>
    </div>
  );
}
