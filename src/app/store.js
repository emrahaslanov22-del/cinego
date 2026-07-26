import { configureStore } from "@reduxjs/toolkit";
import ticketReducer from "../features/tickets/ticketSlice";
import { loadCart, saveCart } from "../features/tickets/ticketStorage";

const persistedCart = loadCart();

export const store = configureStore({
  reducer: {
    tickets: ticketReducer,
  },

  preloadedState: persistedCart
    ? {
        tickets: persistedCart,
      }
    : undefined,
});

store.subscribe(() => {
  saveCart(store.getState().tickets);
});
