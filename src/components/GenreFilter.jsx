import React from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

export default function GenreFilter({
  genre,
  setGenre,
}) {
  return (
    <FormControl fullWidth>
      <InputLabel>Genre</InputLabel>

      <Select sx={{ms:1}}
        value={genre}
        label="Genre"
        onChange={(e) =>
          setGenre(e.target.value)
        }
      >
        <MenuItem value="All">All</MenuItem>

        <MenuItem value="Science Fiction">
          Science Fiction
        </MenuItem>

        <MenuItem value="Action">
          Action
        </MenuItem>

        <MenuItem value="Drama">
          Drama
        </MenuItem>

        <MenuItem value="Adventure">
          Adventure
        </MenuItem>

        <MenuItem value="Animation">
          Animation
        </MenuItem>

        <MenuItem value="Crime">
          Crime
        </MenuItem>
      </Select>
    </FormControl>
  );
}