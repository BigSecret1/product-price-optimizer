"use client";
import React from "react";
import {
  Box,
  Switch,
  Typography,
  TextField,
  Select,
  MenuItem,
  Button,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";

export default function ProductSearchAndFilter({
  category,
  onCategoryChange,
  search,
  onSearchChange,
  forecast,
  onForecastChange,
  onFilterClick,
}) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      {/* Switch */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Switch
          checked={forecast}
          onChange={onForecastChange}
          color="success"
          sx={{ transform: "scale(0.8)" }}
        />
        <Typography variant="caption">With Demand Forecast</Typography>
      </Box>

      {/* Search Box */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          border: "1px solid #009688",
          borderRadius: 2, // ✅ curvy search box
          px: 1,
          height: 32,
        }}
      >
        <SearchIcon fontSize="small" />
        <TextField
          placeholder="Search"
          variant="standard"
          value={search}
          onChange={onSearchChange}
          InputProps={{ disableUnderline: true }}
          sx={{ input: { color: "white", fontSize: "0.8rem" }, width: 300 }}
        />
      </Box>

      {/* Category */}
      <Typography variant="caption">Category:</Typography>
      <Select
        value={category}
        onChange={onCategoryChange}
        size="small"
        sx={{
          color: "white",
          border: "1px solid #009688",
          borderRadius: 2,
          minWidth: 10,
          height: 32,
          fontSize: "0.8rem",
        }}
      >
        <MenuItem value="All">All</MenuItem>
        <MenuItem value="Stationary">Stationary</MenuItem>
        <MenuItem value="Electronics">Electronics</MenuItem>
        <MenuItem value="Groceries">Groceries</MenuItem>
      </Select>

      {/* Filter */}
      <Button
        variant="outlined"
        size="small"
        startIcon={<FilterListIcon fontSize="small" />}
        onClick={onFilterClick}
        sx={{
          borderColor: "#009688",
          color: "#009688",
          textTransform: "none",
          fontSize: "0.75rem",
          height: 32,
        }}
      >
        Filter
      </Button>
    </Box>
  );
}
