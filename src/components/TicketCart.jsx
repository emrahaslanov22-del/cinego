import React from "react";
import { useSelector } from "react-redux";
import { Box, Typography } from "@mui/material";
import TicketItem from "./TicketItem";
import { selectTickets } from "../features/tickets/ticketSelectors";

export default function TicketCart() {
  const tickets = useSelector(selectTickets);

  if (tickets.length === 0) {
    return (
      <Box
        sx={{
          textAlign: "center",
          py: 8,
          borderRadius: 3,
          boxShadow: 2,
          bgcolor: "#fafafa",
          mt:2,
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
        >
          Your cart is empty
        </Typography>

        <Typography color="text.secondary">
          Choose a movie and start booking your tickets
        </Typography>
      </Box>
    );
  }

  return (
    <>
      {tickets.map((ticket) => (
        <TicketItem
          key={ticket.id}
          ticket={ticket}
        />
      ))}
    </>
  );
}