"use client";

import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

import ForecastVisual from "./ForecastVisual";
import ForecastSummary from "./ForecastSummary";

export default function DemandForecast({
  open,
  onClose,
  chartData,
  tableData,
}) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle
        sx={{
          m: 0,
          p: 2,
          bgcolor: "#202124;", // background color
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h6" component="span">
          Demand Forecast
        </Typography>
        <IconButton onClick={onClose} sx={{ color: "white" }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ backgroundColor: "#202124;" }}>
        <Box sx={{ mb: 3 }}>
          <ForecastVisual data={chartData} />
        </Box>
        <ForecastSummary rows={tableData} />
      </DialogContent>
    </Dialog>
  );
}
