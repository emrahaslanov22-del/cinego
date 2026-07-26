import { createSelector } from "@reduxjs/toolkit";

export const selectTickets = (state) => state.tickets.tickets;
export const selectDiscount = (state) => state.tickets.discount;
export const selectPromoCode = (state) => state.tickets.promoCode;
export const selectPromoError = (state) => state.tickets.promoError;

export const selectTotalTicketCount = createSelector(
  [selectTickets],
  (tickets) => tickets.reduce((total, ticket) => total + ticket.quantity, 0),
);

export const selectSubtotal = createSelector([selectTickets], (tickets) =>
  tickets.reduce((total, ticket) => total + ticket.price * ticket.quantity, 0),
);

export const selectDiscountAmount = createSelector(
  [selectSubtotal, selectDiscount],
  (subtotal, discount) => subtotal * (discount / 100),
);

export const selectFinalPrice = createSelector(
  [selectSubtotal, selectDiscountAmount],
  (subtotal, discountAmount) => subtotal - discountAmount,
);
