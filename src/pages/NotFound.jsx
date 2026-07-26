import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Typography
        variant="h2"
        fontWeight="bold"
      >
        404
      </Typography>

      <Typography
        mb={3}
      >
        Page Not Found
      </Typography>

      <Button
        component={Link}
        to="/"
        variant="contained"
      >
        Go Home
      </Button>
    </Box>
  );
}