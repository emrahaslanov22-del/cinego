import React, { useMemo, useState } from "react";
import {
  Container,
  Grid,
  CircularProgress,
  Box,
  Stack,
  Typography,
} from "@mui/material";
import useMovies from "../hooks/useMovies";
import MovieCard from "./MovieCard";
import SearchBox from "./SearchBox";
import GenreFilter from "./GenreFilter";

export default function MovieList() {
  const { movies, loading } = useMovies();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const searchMatch = movie.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const genreMatch = genre === "All" || movie.genre === genre;

      return searchMatch && genreMatch;
    });
  }, [movies, search, genre]);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 10,
        }}
      >
        <CircularProgress size={50} />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} mb={4}>
        <Box flex={2}>
          <SearchBox search={search} setSearch={setSearch} />
        </Box>

        <Box flex={1}>
          <GenreFilter genre={genre} setGenre={setGenre} />
        </Box>
      </Stack>

      {filteredMovies.length === 0 ? (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
          }}
        >
          <Typography variant="h5" color="text.secondary">
            No movies found
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {filteredMovies.map((movie) => (
            <Grid
              key={movie.id}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3,
              }}
            >
              <MovieCard movie={movie} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}
