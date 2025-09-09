"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  Typography,
} from "@mui/material";

export default function AddProduct({ open, setOpen }) {
  const [formData, setFormData] = useState({
    productName: "",
    category: "",
    costPrice: "",
    sellingPrice: "",
    description: "",
    stock: "",
    unitsSold: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleClose = () => setOpen(false);
  const handleAdd = () => {
    console.log("New Product Data:", formData);
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          backgroundColor: "#202124", // dark background
          color: "white",
          borderRadius: 2,
        },
      }}
    >
      {/* Title */}
      <DialogTitle
        sx={{ pb: 1, color: "#00E676", fontWeight: "bold" }}
        variant="h6" // This ensures DialogTitle uses h6 styling
      >
        Add New Product
      </DialogTitle>

      {/* Content */}
      <DialogContent>
        <Grid container spacing={6}>
          {/* Product Name */}
          <Grid item xs={12}>
            <Typography sx={{ fontWeight: "bold", mb: 0.5 }}>
              Product Name :
            </Typography>
            <TextField
              name="productName"
              placeholder="Enter Product Name"
              value={formData.productName}
              onChange={handleChange}
              fullWidth
              variant="filled"
              InputProps={{
                disableUnderline: true,
                sx: {
                  backgroundColor: "#2a2b2d",
                  borderRadius: 1,
                  color: "white",
                },
              }}
              inputProps={{ style: { color: "white" } }}
              InputLabelProps={{ style: { color: "white" } }}
            />
          </Grid>

          {/* Product Category */}
          <Grid item xs={12}>
            <Typography sx={{ fontWeight: "bold", mb: 0.5 }}>
              Product Category :
            </Typography>
            <TextField
              name="category"
              placeholder="Enter Product Category"
              value={formData.category}
              onChange={handleChange}
              fullWidth
              variant="filled"
              InputProps={{
                disableUnderline: true,
                sx: {
                  backgroundColor: "#2a2b2d",
                  borderRadius: 1,
                  color: "white",
                },
              }}
            />
          </Grid>

          {/* Cost Price & Selling Price */}
          <Grid item xs={6}>
            <Typography sx={{ fontWeight: "bold", mb: 0.5 }}>
              Cost Price :
            </Typography>
            <TextField
              name="costPrice"
              placeholder="xx,xxx,xxx"
              value={formData.costPrice}
              onChange={handleChange}
              fullWidth
              variant="filled"
              InputProps={{
                disableUnderline: true,
                sx: {
                  backgroundColor: "#2a2b2d",
                  borderRadius: 1,
                  color: "white",
                },
              }}
            />
          </Grid>
          <Grid item xs={6}>
            <Typography sx={{ fontWeight: "bold", mb: 0.5 }}>
              Selling Price :
            </Typography>
            <TextField
              name="sellingPrice"
              placeholder="xx,xxx,xxx"
              value={formData.sellingPrice}
              onChange={handleChange}
              fullWidth
              variant="filled"
              InputProps={{
                disableUnderline: true,
                sx: {
                  backgroundColor: "#2a2b2d",
                  borderRadius: 1,
                  color: "white",
                },
              }}
            />
          </Grid>

          {/* Stock & Units Sold */}
          <Grid item xs={6}>
            <Typography sx={{ fontWeight: "bold", mb: 0.5 }}>
              Available Stock :
            </Typography>
            <TextField
              name="stock"
              placeholder="xx,xxx,xxx"
              value={formData.stock}
              onChange={handleChange}
              fullWidth
              variant="filled"
              InputProps={{
                disableUnderline: true,
                sx: {
                  backgroundColor: "#2a2b2d",
                  borderRadius: 1,
                  color: "white",
                },
              }}
            />
          </Grid>
          <Grid item xs={6}>
            <Typography sx={{ fontWeight: "bold", mb: 0.5 }}>
              Units Sold :
            </Typography>
            <TextField
              name="unitsSold"
              placeholder="xx,xxx,xxx"
              value={formData.unitsSold}
              onChange={handleChange}
              fullWidth
              variant="filled"
              InputProps={{
                disableUnderline: true,
                sx: {
                  backgroundColor: "#2a2b2d",
                  borderRadius: 1,
                  color: "white",
                },
              }}
            />
          </Grid>
          {/* Description */}
          <Grid item xs={12} sx={{ width: "500px", maxWidth: "100%" }}>
            <Typography sx={{ fontWeight: "bold", mb: 0.5 }}>
              Description :
            </Typography>
            <TextField
              name="description"
              placeholder="Enter Description"
              value={formData.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
              variant="filled"
              InputProps={{
                disableUnderline: true,
                sx: {
                  backgroundColor: "#2a2b2d",
                  borderRadius: 1,
                  color: "white",
                },
              }}
            />
          </Grid>
        </Grid>
      </DialogContent>

      {/* Actions */}
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={handleClose}
          variant="outlined"
          sx={{
            color: "white",
            borderColor: "white",
            "&:hover": { borderColor: "gray", color: "gray" },
            px: 3,
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleAdd}
          variant="contained"
          sx={{
            backgroundColor: "#00E676",
            color: "#202124",
            fontWeight: "bold",
            "&:hover": { backgroundColor: "#00c853" },
            px: 4,
          }}
        >
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}
