"use client";

import React from "react";
import { Box, Typography, IconButton, Tooltip } from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import { DataGrid } from "@mui/x-data-grid";

export default function BrowseProducts({
  columns = [],
  rows = [],
  loading = false,
  onRefresh,
}) {
  return (
    <Box sx={{ mt: 2 }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mb: 1,
          px: 0.5,
        }}
      >
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Products
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.7 }}>
          ({rows?.length ?? 0})
        </Typography>
        <Box sx={{ flex: 1 }} />
        <Tooltip title="Refresh">
          <IconButton size="small" onClick={onRefresh}>
            <RefreshIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Either give the grid a fixed-height container OR use autoHeight */}
      <Box sx={{ height: 560, width: "100%" }}>
        <DataGrid
          rows={Array.isArray(rows) ? rows : []}
          columns={columns}
          loading={loading}
          // critical if backend rows don't have literal `id`
          getRowId={(row) =>
            row.id ?? row._id ?? row.product_id ?? row.productId ?? `${row.name}-${row.category}-${row.selling_price}`
          }
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 25, 50]}
          initialState={{
            pagination: { paginationModel: { pageSize: 10, page: 0 } },
            sorting: { sortModel: [{ field: "name", sort: "asc" }] },
          }}
          // If you prefer no fixed height, replace container height with autoHeight
          // autoHeight
        />
      </Box>
    </Box>
  );
}
