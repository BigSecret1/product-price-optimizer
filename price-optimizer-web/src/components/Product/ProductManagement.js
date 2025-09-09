"use client";

import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import AssessmentIcon from "@mui/icons-material/Assessment";

import ProductSearchAndFilter from "./components/ProductSearchAndFilter.js";
import BrowseProducts from "./components/BrowseProducts.js";
import DemandForecast from "./components/demand-forcast/DemandForecast.js";
import Filter from "./components/Filter.js";
import AddProduct from "./components/AddProduct.js";
import ApiManager from "@/core/api-manager.js";

export default function ProductManagement() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [forecast, setForecast] = useState(true);

  const [openForecast, setOpenForecast] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [openAddProduct, setOpenAddProduct] = useState(false);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Normalize any backend shape into what the grid expects
  const normalizeProducts = (list = []) =>
    list.map((p, idx) => ({
      id: p.id ?? p._id ?? p.product_id ?? p.productId ?? `row-${idx}`,
      name: p.name ?? p.product_name ?? "",
      category: p.category ?? p.product_category ?? "Unknown",
      description: p.description ?? "",
      cost_price: p.cost_price ?? p.costPrice ?? 0,
      selling_price: p.selling_price ?? p.sellingPrice ?? 0,
      stock_available: p.stock_available ?? p.stockAvailable ?? 0,
      units_sold: p.units_sold ?? p.unitsSold ?? 0,
    }));

  const columns = [
    { field: "name", headerName: "Product Name", width: 220 },
    { field: "category", headerName: "Product Category", width: 170 },
    { field: "description", headerName: "Description", width: 360 },
    { field: "cost_price", headerName: "Cost Price", width: 140 },
    { field: "selling_price", headerName: "Selling Price", width: 140 },
    { field: "stock_available", headerName: "Available Stock", width: 160 },
    { field: "units_sold", headerName: "Units Sold", width: 140 },
  ];

  // Fetch products from API
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await ApiManager.listProducts(); // must return an array
      setProducts(normalizeProducts(data));
    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]); // ensure array
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Optional front-end filtering for search/category (kept simple)
  const filteredProducts = products.filter((p) => {
    const matchCategory = category === "All" || p.category === category;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      String(p.category).toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  return (
    <div>
      <h1>Create and Manage Products</h1>

      <AppBar
        position="static"
        sx={{ backgroundColor: "#1e1e1e", px: 2, boxShadow: "none" }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
            minHeight: 48,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 500 }}>
              Select Bulk
            </Typography>
          </Box>

          <ProductSearchAndFilter
            category={category}
            onCategoryChange={(e) => setCategory(e.target.value)}
            search={search}
            onSearchChange={(e) => setSearch(e.target.value)}
            forecast={forecast}
            onForecastChange={() => setForecast((prev) => !prev)}
            onFilterClick={() => setFilterOpen(true)}
          />

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Button
              variant="contained"
              color="success"
              size="small"
              onClick={() => setOpenAddProduct(true)}
              startIcon={<AddIcon fontSize="small" />}
              sx={{ fontSize: "0.75rem", textTransform: "none", height: 32 }}
            >
              New
            </Button>
            <Button
              variant="contained"
              color="success"
              size="small"
              onClick={() => setOpenForecast(true)}
              startIcon={<AssessmentIcon fontSize="small" />}
              sx={{ fontSize: "0.75rem", textTransform: "none", height: 32 }}
            >
              Forecast
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Dialogs */}
      <Filter open={filterOpen} setOpen={setFilterOpen} />
      <AddProduct open={openAddProduct} setOpen={setOpenAddProduct} />

      <DemandForecast
        open={openForecast}
        onClose={() => setOpenForecast(false)}
        chartData={[]} // update later with API-driven chart data
        tableData={filteredProducts}
      />

      {/* Products Table */}
      <BrowseProducts
        columns={columns}
        rows={filteredProducts}
        loading={loading}
        onRefresh={fetchProducts}
      />
    </div>
  );
}
