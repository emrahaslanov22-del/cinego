import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          minHeight: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          textAlign: "center",
        }}
      >
        <Typography
          variant="h2"
          fontWeight="bold"
          gutterBottom
        >
          Welcome To CineGo
        </Typography>

        <Typography
          variant="h6"
          color="text.secondary"
          mb={4}
        >
          Book your favorite movies quickly and easily
        </Typography>

        <Button
          component={Link}
          to="/movies"
          variant="contained"
          size="large"
        >
          Browse Movies
        </Button>
      </Box>
    </Container>
  );
}