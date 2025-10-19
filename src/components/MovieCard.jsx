import React, { useContext } from "react";
import { MovieContext } from "../contexts/MovieContext";

export default function MovieCard({ movie }) {
  const { favorites, setFavorites } = useContext(MovieContext);

  const toggleFavorite = () => {
    if (favorites.find((m) => m.imdbID === movie.imdbID)) {
      setFavorites(favorites.filter((m) => m.imdbID !== movie.imdbID));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div className="border p-3 rounded shadow hover:scale-105 transition relative">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}
        alt={movie.Title}
        className="w-full h-64 object-cover rounded"
        loading="lazy"
      />
      <h2 className="font-bold mt-2">{movie.Title}</h2>
      <p>{movie.Year}</p>
      <button
        onClick={toggleFavorite}
        className={`absolute top-2 right-2 px-2 py-1 rounded text-white font-bold ${
          favorites.find((m) => m.imdbID === movie.imdbID)
            ? "bg-red-500 hover:bg-red-600"
            : "bg-green-500 hover:bg-green-600"
        } transition`}
      >
        {favorites.find((m) => m.imdbID === movie.imdbID) ? "Remove" : "Fav"}
      </button>
    </div>
  );
}
