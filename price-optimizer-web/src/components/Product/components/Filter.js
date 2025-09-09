"use client";
import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Slider,
  Typography,
  Box,
} from "@mui/material";

export default function Filter({ open, setOpen }) {
  const [priceRange, setPriceRange] = useState([100, 1000]); // default min/max
  const [rating, setRating] = useState(3);

  const handleClose = () => setOpen(false);
  const handleApply = () => {
    console.log("Applied Filters:", { priceRange, rating });
    setOpen(false);
  };

  return (
    <div>
      {/* Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            backgroundColor: "#202124", // primary color
            color: "white", // font color
          },
        }}
      >
        <DialogTitle sx={{ color: "white" }}>Filter Options</DialogTitle>

        <DialogContent>
          {/* Price Filter */}
          <Box my={2}>
            <Typography gutterBottom sx={{ color: "white" }}>
              Price Range
            </Typography>
            <Slider
              value={priceRange}
              onChange={(e, newValue) => setPriceRange(newValue)}
              valueLabelDisplay="auto"
              min={0}
              max={5000}
              sx={{
                color: "white", // secondary color
              }}
            />
            <Box display="flex" gap={2}>
              <TextField
                label="Min Price"
                type="number"
                value={priceRange[0]}
                onChange={(e) =>
                  setPriceRange([+e.target.value, priceRange[1]])
                }
                fullWidth
                InputLabelProps={{ style: { color: "white" } }}
                InputProps={{
                  style: { color: "white", borderColor: "white" },
                }}
              />
              <TextField
                label="Max Price"
                type="number"
                value={priceRange[1]}
                onChange={(e) =>
                  setPriceRange([priceRange[0], +e.target.value])
                }
                fullWidth
                InputLabelProps={{ style: { color: "white" } }}
                InputProps={{
                  style: { color: "white", borderColor: "white" },
                }}
              />
            </Box>
          </Box>

          {/* Rating Filter */}
          <Box my={3}>
            <Typography gutterBottom sx={{ color: "white" }}>
              Rating
            </Typography>
            <Slider
              value={rating}
              onChange={(e, newValue) => setRating(newValue)}
              valueLabelDisplay="auto"
              min={1}
              max={5}
              step={1}
              marks
              sx={{
                color: "white", // secondary color
              }}
            />
          </Box>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={handleClose}
            sx={{
              color: "white",
              borderColor: "white",
              "&:hover": { borderColor: "gray", color: "gray" },
            }}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button
            onClick={handleApply}
            variant="contained"
            sx={{
              backgroundColor: "green",
              color: "white",
              "&:hover": { backgroundColor: "gray", color: "#202124" },
            }}
          >
            Apply
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
