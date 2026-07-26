import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Paper, Typography, Divider, Button, Stack, Box } from "@mui/material";
import PaymentIcon from "@mui/icons-material/Payment";
import {
  selectTotalTicketCount,
  selectSubtotal,
  selectDiscountAmount,
  selectFinalPrice,
} from "../features/tickets/ticketSelectors";

export default function OrderSummary() {
  const navigate = useNavigate();
  const totalTickets = useSelector(selectTotalTicketCount);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscountAmount);
  const finalPrice = useSelector(selectFinalPrice);

  const summary = useMemo(
    () => ({
      totalTickets,
      subtotal,
      discount,
      finalPrice,
    }),
    [totalTickets, subtotal, discount, finalPrice],
  );

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Order Summary
      </Typography>

      <Divider sx={{ mb: 3 }} />

      <Stack spacing={2}>
        <Box display="flex" justifyContent="space-between">
          <Typography>Total Tickets</Typography>

          <Typography fontWeight="bold">{summary.totalTickets}</Typography>
        </Box>

        <Box display="flex" justifyContent="space-between">
          <Typography>Subtotal</Typography>

          <Typography fontWeight="bold">
            ${summary.subtotal.toFixed(2)}
          </Typography>
        </Box>

        <Box display="flex" justifyContent="space-between">
          <Typography color="error">Discount</Typography>

          <Typography color="error" fontWeight="bold">
            -${summary.discount.toFixed(2)}
          </Typography>
        </Box>

        <Divider />

        <Box display="flex" justifyContent="space-between">
          <Typography variant="h6" fontWeight="bold">
            Total
          </Typography>

          <Typography variant="h6" color="success.main" fontWeight="bold">
            ${summary.finalPrice.toFixed(2)}
          </Typography>
        </Box>

        <Button
          variant="contained"
          size="large"
          startIcon={<PaymentIcon />}
          disabled={summary.totalTickets === 0}
          onClick={() => navigate("/checkout")}
        >
          Proceed to Checkout
        </Button>
      </Stack>
    </Paper>
  );
}
