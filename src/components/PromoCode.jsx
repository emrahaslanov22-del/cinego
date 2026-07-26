import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
} from "@mui/material";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import { applyPromoCode, resetPromo } from "../features/tickets/ticketSlice";
import {
  selectPromoCode,
  selectPromoError,
} from "../features/tickets/ticketSelectors";

export default function PromoCode() {
  const dispatch = useDispatch();
  const promoCode = useSelector(selectPromoCode);
  const promoError = useSelector(selectPromoError);
  const [code, setCode] = useState(promoCode);

  const handleApply = () => {
    dispatch(applyPromoCode(code));
  };

  return (
    <Paper
      elevation={3}
      sx={{
        p: 3,
        borderRadius: 3,
      }}
    >
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Promo Code
      </Typography>

      <Stack spacing={2}>
        <TextField
          label="Enter promo code"
          placeholder="CINEMA20"
          fullWidth
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <Button
          variant="contained"
          startIcon={<LocalOfferIcon />}
          onClick={handleApply}
        >
          Apply
        </Button>

        {promoCode && !promoError && (
          <Alert severity="success" onClose={() => dispatch(resetPromo())}>
            Promo code applied successfully
          </Alert>
        )}

        {promoError && <Alert severity="error">{promoError}</Alert>}
      </Stack>
    </Paper>
  );
}
