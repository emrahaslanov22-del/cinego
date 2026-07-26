import React from "react";
import { useDispatch } from "react-redux";
import { Container, Grid, Typography, Stack, Button } from "@mui/material";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import TicketCart from "../components/TicketCart";
import PromoCode from "../components/PromoCode";
import OrderSummary from "../components/OrderSummary";
import { clearTickets } from "../features/tickets/ticketSlice";

export default function Cart() {
  const dispatch = useDispatch();

  return (
    <Container maxWidth="xl" sx={{ py: 5 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Typography variant="h4" fontWeight="bold"></Typography>

        <Button
          variant="contained"
          color="error"
          startIcon={<DeleteSweepIcon />}
          onClick={() => dispatch(clearTickets())}
        >
          Clear Cart
        </Button>
      </Stack>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 8 }}>
          <TicketCart />
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Stack spacing={3}>
            <PromoCode />
            <OrderSummary />
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
