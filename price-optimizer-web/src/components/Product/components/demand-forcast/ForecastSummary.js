"use client";

import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box } from "@mui/material";

export default function ForecastSummary({ rows }) {
  const columns = [
    { field: "productName", headerName: "Product Name", flex: 1 },
    { field: "category", headerName: "Product Category", flex: 1 },
    { field: "costPrice", headerName: "Cost Price", flex: 1 },
    { field: "sellingPrice", headerName: "Selling Price", flex: 1 },
    { field: "stock", headerName: "Available Stock", flex: 1 },
    { field: "sold", headerName: "Units Sold", flex: 1 },
    {
      field: "forecast",
      headerName: "Calculated Demand ",
      flex: 1,
      cellClassName: "forecast-cell",
    },
  ];

  return (
    <Box sx={{ height: 300, mt: 2 }}>
      <DataGrid
        rows={rows}
        columns={columns}
        disableRowSelectionOnClick
        hideFooter
        sx={{
          "& .forecast-cell": {
            backgroundColor: "#00e5ff20",
            fontWeight: "bold",
            color: "#00e5ff",
          },
        }}
      />
    </Box>
  );
}
