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
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  OutlinedInput,
  Box,
  Chip,
} from "@mui/material";

export default function EditUser({ open, setOpen, userData, onSave }) {
  const [formData, setFormData] = useState(
    userData || {
      firstName: "",
      lastName: "",
      email: "",
      roles: [],
    }
  );

  const rolesList = [
    "Admin",
    "User",
    "Supplier",
    "Hybridboy",
    "Manager",
    "Support",
    "Auditor",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRolesChange = (event) => {
    const {
      target: { value },
    } = event;
    setFormData((prev) => ({
      ...prev,
      roles: typeof value === "string" ? value.split(",") : value,
    }));
  };

  const handleSave = () => {
    onSave(formData);
    setOpen(false);
  };

  const MenuProps = {
    PaperProps: { style: { maxHeight: 200 } },
  };

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      PaperProps={{
        sx: { backgroundColor: "#1f1f1f", padding: 3, minWidth: 500 },
      }}
    >
      <DialogTitle sx={{ color: "#00ff7f" }}>
        {userData ? "Edit User" : "Add User"}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} direction="column" sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              fullWidth
              variant="filled"
              InputProps={{ sx: { backgroundColor: "#2c2c2c", color: "#fff" } }}
              InputLabelProps={{ sx: { color: "#ccc" } }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              fullWidth
              variant="filled"
              InputProps={{ sx: { backgroundColor: "#2c2c2c", color: "#fff" } }}
              InputLabelProps={{ sx: { color: "#ccc" } }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              variant="filled"
              InputProps={{ sx: { backgroundColor: "#2c2c2c", color: "#fff" } }}
              InputLabelProps={{ sx: { color: "#ccc" } }}
            />
          </Grid>
          <Grid item xs={12}>
            <FormControl
              fullWidth
              variant="outlined"
              sx={{
                backgroundColor: "#2c2c2c",
                color: "white",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#00bfff",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#00ff7f",
                },
                "& .MuiInputLabel-root": { color: "#00bfff" },
                "& .MuiInputLabel-root.Mui-focused": { color: "#00ff7f" },
              }}
            >
              <InputLabel id="roles-label" sx={{ color: "#00bfff" }}>
                Roles
              </InputLabel>
              <Select
                labelId="roles-label"
                id="roles"
                label="Roles"
                value={formData.roles[0] || ""}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, roles: [e.target.value] }))
                }
                input={<OutlinedInput label="Roles" />}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      backgroundColor: "#222", // dark menu background
                      color: "#fff", // menu text color
                    },
                  },
                }}
                sx={{
                  color: "#fff",
                  ".MuiSelect-icon": { color: "#fff" },
                  "& .MuiOutlinedInput-input": { color: "#fff" },
                }}
              >
                {rolesList.map((role) => (
                  <MenuItem
                    key={role}
                    value={role}
                    sx={{
                      color: "#fff",
                      backgroundColor:
                        formData.roles[0] === role ? "#333" : "#222",
                      "&.Mui-selected": {
                        backgroundColor: "#00bfff",
                        color: "#000",
                      },
                      "&.Mui-selected:hover": {
                        backgroundColor: "#00e76f",
                        color: "#000",
                      },
                      "&:hover": { backgroundColor: "#444" },
                    }}
                  >
                    {role}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "flex-end", mt: 2 }}>
        <Button
          onClick={() => setOpen(false)}
          sx={{
            border: "1px solid #fff",
            color: "#fff",
            "&:hover": { backgroundColor: "#333" },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          variant="contained"
          sx={{
            backgroundColor: "#00ff7f",
            color: "#000",
            "&:hover": { backgroundColor: "#00e76f" },
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}
