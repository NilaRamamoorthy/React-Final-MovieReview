import { useState, useEffect } from "react";
import axios from "axios";

const API_KEY = "daf5ec84"; // replace with your OMDb API key

export default function useMovies(query, page) {
  const [movies, setMovies] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    setLoading(true);

    axios
      .get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&page=${page}`)
      .then((res) => {
        if (res.data.Search) {
          setMovies(res.data.Search);
          setTotalResults(parseInt(res.data.totalResults));
        } else {
          setMovies([]);
          setTotalResults(0);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [query, page]);

  return { movies, totalResults, loading };
}
