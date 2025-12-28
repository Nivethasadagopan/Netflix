import { useNavigate } from "react-router-dom";

export default function MovieRow({ title, movies }) {
  const navigate = useNavigate();

  const imgBase = "https://image.tmdb.org/t/p/w500";

  return (
    <section className="mb-8">
      <h2 className="text-xl md:text-2xl font-semibold text-white mb-3 px-4 md:px-8">
        {title}
      </h2>
      <div className="flex gap-2 overflow-x-auto px-4 md:px-8 pb-2">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="min-w-[120px] md:min-w-[160px] cursor-pointer"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            {movie.poster_path ? (
              <img
                src={`${imgBase}${movie.poster_path}`}
                alt={movie.title}
                className="rounded-md hover:scale-105 transition-transform"
              />
            ) : (
              <div className="w-full h-[180px] bg-gray-700 rounded-md flex items-center justify-center text-xs text-gray-300">
                No Image
              </div>
            )}
            <p className="text-xs md:text-sm text-gray-300 mt-1 line-clamp-2">
              {movie.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
