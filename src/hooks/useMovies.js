import { useEffect, useState } from "react";
import { getMovies } from "../services/movieService";

export default function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  async function loadMovies() {
    try {
      const data = await getMovies();
      setMovies(data);
    } finally {
      setLoading(false);
    }
  }

  return {
    movies,
    loading,
  };
}
