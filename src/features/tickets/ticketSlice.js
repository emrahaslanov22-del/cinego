import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tickets: [],
  discount: 0,
  promoCode: "",
  promoError: "",
};

const findTicket = (tickets, id) => {
  return tickets.find((ticket) => ticket.id === id);
};

const ticketSlice = createSlice({
  name: "tickets",

  initialState,

  reducers: {
    addTicket: (state, action) => {
      const movie = action.payload;

      const ticket = findTicket(state.tickets, movie.id);

      if (ticket) {
        if (ticket.quantity >= 8) return;

        ticket.quantity += 1;
      } else {
        state.tickets.push({
          ...movie,
          quantity: 1,
        });
      }
    },

    increaseQuantity: (state, action) => {
      const id = action.payload;

      const ticket = findTicket(state.tickets, id);

      if (!ticket) return;

      if (ticket.quantity >= 8) return;

      ticket.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      const id = action.payload;

      const ticket = findTicket(state.tickets, id);

      if (!ticket) return;

      if (ticket.quantity === 1) {
        state.tickets = state.tickets.filter((item) => item.id !== id);
        return;
      }

      ticket.quantity -= 1;
    },

    removeTicket: (state, action) => {
      state.tickets = state.tickets.filter(
        (item) => item.id !== action.payload,
      );
    },

    clearTickets: (state) => {
      state.tickets = [];
      state.discount = 0;
      state.promoCode = "";
      state.promoError = "";
    },

    applyPromoCode: (state, action) => {
      const code = action.payload.trim().toUpperCase();

      if (code === "CINEMA20") {
        state.discount = 20;
        state.promoCode = code;
        state.promoError = "";
      } else {
        state.discount = 0;
        state.promoCode = "";
        state.promoError = "Invalid promo code.";
      }
    },

    resetPromo: (state) => {
      state.discount = 0;
      state.promoCode = "";
      state.promoError = "";
    },
  },
});

export const {
  addTicket,
  increaseQuantity,
  decreaseQuantity,
  removeTicket,
  clearTickets,
  applyPromoCode,
  resetPromo,
} = ticketSlice.actions;

export default ticketSlice.reducer;
