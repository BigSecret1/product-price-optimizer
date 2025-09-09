"use client";

import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Divider,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import AssessmentIcon from "@mui/icons-material/Assessment";

import ProductSearchAndFilter from "./components/ProductSearchAndFilter";
import BrowseProducts from "./components/BrowseProducts";
import { dummyPriceProductData } from "./components/dummyProduct";

export default function ProductPriceOptimization() {
  const [category, setCategory] = React.useState("All");
  const [search, setSearch] = React.useState("");
  const [forecast, setForecast] = React.useState(true);

  const columns = [
    { field: "productName", headerName: "Product Name", width: 200 },
    { field: "category", headerName: "Product Category", width: 150 },
    { field: "description", headerName: "Description", width: 450 },
    { field: "costPrice", headerName: "Cost Price", width: 120 },
    { field: "sellingPrice", headerName: "Selling Price", width: 120 },
    { field: "optizedPrice", headerName: "Optimized Price", width: 100 },
  ];

  const fetchData = async (page) => {
    // Replace with API call
    return Array.from({ length: 20 }).map((_, i) => ({
      id: page * 20 + i,
      productName: `Product ${page * 20 + i}`,
      category: "Stationary",
      costPrice: `$${(Math.random() * 10).toFixed(2)}`,
      sellingPrice: `$${(Math.random() * 20).toFixed(2)}`,
      description: "Lorem ipsum dolor sit amet...",
      stock: Math.floor(Math.random() * 1000),
      sold: Math.floor(Math.random() * 500),
    }));
  };

  return (
    <div>
        <h1>Price Optimization</h1>
      <AppBar
        position="static"
        sx={{ backgroundColor: "#1e1e1e", px: 2, boxShadow: "none" }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: 2,
            minHeight: 48,
          }}
        >
          <ProductSearchAndFilter
            category={category}
            onCategoryChange={(e) => setCategory(e.target.value)}
            search={search}
            onSearchChange={(e) => setSearch(e.target.value)}
            forecast={forecast}
            onForecastChange={() => setForecast(!forecast)}
            onFilterClick={() => console.log("Filter clicked")}
          />
        </Toolbar>
      </AppBar>

      <BrowseProducts
        columns={columns}
        fetchData={fetchData}
        dummyRows={dummyPriceProductData}
      />
    </div>
  );
}
