import React from "react";
import { useDispatch } from "react-redux";
import {
  increaseQuantity,
  decreaseQuantity,
  removeTicket,
} from "../features/tickets/ticketSlice";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  IconButton,
  Button,
  Stack,
  Box,
  Chip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";

export default function TicketItem({ ticket }) {
  const dispatch = useDispatch();

  return (
    <Card
      elevation={3}
      sx={{
        display: "flex",
        borderRadius: 3,
        overflow: "hidden",
        mb: 3,
        mt:3,
      }}
    >
      <CardMedia
        component="img"
        image={ticket.image}
        alt={ticket.title}
        sx={{
          width: 170,
          objectFit: "cover",
        }}
      />

      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6" fontWeight="bold">
          {ticket.title}
        </Typography>

        <Stack sx={{mt:1}} direction="row" spacing={1} mt={1} mb={2}>
          <Chip
            icon={<LocalMoviesIcon />}
            label={ticket.genre}
            color="primary"
          />

          <Chip icon={<AccessTimeIcon />} label={`${ticket.duration} min`} />
        </Stack>

        <Typography sx={{mt:1}} variant="body1">
          Ticket Price:
          <strong> ${ticket.price}</strong>
        </Typography>

        <Typography sx={{mt:1}}>
          Total:
          <strong> ${ticket.price * ticket.quantity}</strong>
        </Typography>

        <Box
          mt={3}
          display="flex"
          justifyContent="space-between"
          alignItems="center"
        >
          <Stack direction="row" spacing={1}>
            <IconButton
              color="primary"
              onClick={() => dispatch(decreaseQuantity(ticket.id))}
            >
              <RemoveIcon />
            </IconButton>

            <Typography
              variant="h6"
              sx={{
                width: 35,
                textAlign: "center",
              }}
            >
              {ticket.quantity}
            </Typography>

            <IconButton
              color="primary"
              onClick={() => dispatch(increaseQuantity(ticket.id))}
            >
              <AddIcon />
            </IconButton>
          </Stack>

          <Button
            color="error"
            variant="contained"
            startIcon={<DeleteIcon />}
            onClick={() => dispatch(removeTicket(ticket.id))}
          >
            Remove
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}
