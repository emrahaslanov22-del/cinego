import React from "react";
import { AppBar, Toolbar, Typography, Button, Badge, Box } from "@mui/material";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectTotalTicketCount } from "../features/tickets/ticketSelectors";
import HomeIcon from "@mui/icons-material/Home";
import MovieIcon from "@mui/icons-material/Movie";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PaymentIcon from "@mui/icons-material/Payment";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";

export default function Header() {
  const totalTickets = useSelector(selectTotalTicketCount);

  const navStyle = ({ isActive }) => ({
    textDecoration: "none",
  });

  const buttonStyle = ({ isActive }) => ({
    color: "#fff",
    backgroundColor: isActive ? "rgba(255,255,255,.15)" : "transparent",
    borderRadius: "10px",
    paddingInline: "14px",
  });

  return (
    <AppBar
      position="sticky"
      elevation={3}
      sx={{
        background: "#111827",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <LocalMoviesIcon sx={{ fontSize: 34 }} />

          <Typography variant="h5" fontWeight="bold">
            CineGo.com
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 1,
          }}
        >
          <NavLink to="/" style={navStyle}>
            {({ isActive }) => (
              <Button startIcon={<HomeIcon />} sx={buttonStyle({ isActive })}>
                Home
              </Button>
            )}
          </NavLink>

          <NavLink to="/movies" style={navStyle}>
            {({ isActive }) => (
              <Button startIcon={<MovieIcon />} sx={buttonStyle({ isActive })}>
                Movies
              </Button>
            )}
          </NavLink>

          <NavLink to="/cart" style={navStyle}>
            {({ isActive }) => (
              <Button
                startIcon={
                  <Badge color="error" badgeContent={totalTickets}>
                    <ShoppingCartIcon />
                  </Badge>
                }
                sx={buttonStyle({ isActive })}
              >
                Cart
              </Button>
            )}
          </NavLink>

          <NavLink to="/checkout" style={navStyle}>
            {({ isActive }) => (
              <Button
                startIcon={<PaymentIcon />}
                sx={buttonStyle({ isActive })}
              >
                Checkout
              </Button>
            )}
          </NavLink>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
