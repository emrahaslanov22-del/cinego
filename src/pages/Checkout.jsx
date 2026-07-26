import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  Stack,
  Box,
  Divider,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {
  selectTickets,
  selectTotalTicketCount,
  selectSubtotal,
  selectDiscountAmount,
  selectFinalPrice,
} from "../features/tickets/ticketSelectors";
import { clearTickets, resetPromo } from "../features/tickets/ticketSlice";
import { createOrder } from "../services/orderService";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const tickets = useSelector(selectTickets);
  const totalTickets = useSelector(selectTotalTicketCount);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscountAmount);
  const finalPrice = useSelector(selectFinalPrice);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleCompleteOrder = async () => {
    if (tickets.length === 0) return;

    setLoading(true);

    try {
      const order = {
        items: tickets,
        totalTickets,
        subtotal,
        discount,
        finalPrice,
        createdAt: new Date().toISOString(),
      };

      await createOrder(order);

      dispatch(clearTickets());
      dispatch(resetPromo());

      setOpen(true);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
    navigate("/");
  };

  if (tickets.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Alert severity="info">Your cart is empty</Alert>
      </Container>
    );
  }

  return (
    <>
      <Container maxWidth="sm" sx={{ py: 5 }}>
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 3,
          }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Checkout
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Stack spacing={2}>
            <Box display="flex" justifyContent="space-between">
              <Typography>Total Tickets</Typography>
              <Typography fontWeight="bold">{totalTickets}</Typography>
            </Box>

            <Box display="flex" justifyContent="space-between">
              <Typography>Subtotal</Typography>
              <Typography fontWeight="bold">${subtotal.toFixed(2)}</Typography>
            </Box>

            <Box display="flex" justifyContent="space-between">
              <Typography color="error">Discount</Typography>

              <Typography color="error" fontWeight="bold">
                -${discount.toFixed(2)}
              </Typography>
            </Box>

            <Divider />

            <Box display="flex" justifyContent="space-between">
              <Typography variant="h6" fontWeight="bold">
                Total
              </Typography>

              <Typography variant="h6" color="success.main" fontWeight="bold">
                ${finalPrice.toFixed(2)}
              </Typography>
            </Box>

            <Button
              variant="contained"
              size="large"
              startIcon={<CheckCircleIcon />}
              onClick={handleCompleteOrder}
              disabled={loading}
            >
              {loading ? "Processing..." : "Complete Order"}
            </Button>
          </Stack>
        </Paper>
      </Container>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Order Completed</DialogTitle>

        <DialogContent>
          <Alert severity="success">
            Your tickets have been booked successfully
          </Alert>
        </DialogContent>

        <DialogActions>
          <Button variant="contained" onClick={handleClose}>
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
