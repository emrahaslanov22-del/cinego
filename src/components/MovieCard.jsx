import React from "react";
import { useDispatch } from "react-redux";
import { addTicket } from "../features/tickets/ticketSlice";
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Stack,
  Box,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";

export default function MovieCard({ movie }) {
  const dispatch = useDispatch();

  const handleAddTicket = () => {
    dispatch(addTicket(movie));
  };

  return (
    <Card
      elevation={4}
      sx={{
        height: "100%",
        borderRadius: 3,
        transition: ".3s",
        display: "flex",
        flexDirection: "column",
        mt: 4,

        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: 10,
        },
      }}
    >
      <CardMedia
        component="img"
        height="420"
        image={movie.image}
        alt={movie.title}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {movie.title}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: "wrap" }}>
          <Chip
            icon={<LocalMoviesIcon />}
            label={movie.genre}
            color="primary"
          />

          <Chip label={`${movie.ageLimit}+`} color="warning" />
        </Stack>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mt: 2,
          }}
        >
          <Typography display="flex" alignItems="center" gap={1}>
            <AccessTimeIcon fontSize="small" />
            {movie.duration} min
          </Typography>

          <Typography variant="h6" color="success.main" fontWeight="bold">
            ${movie.price}
          </Typography>
        </Box>
      </CardContent>

      <CardActions sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="contained"
          size="large"
          startIcon={<ConfirmationNumberIcon />}
          onClick={handleAddTicket}
        >
          Buy Ticket
        </Button>
      </CardActions>
    </Card>
  );
}
