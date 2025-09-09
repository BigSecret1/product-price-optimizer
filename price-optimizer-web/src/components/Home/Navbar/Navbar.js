"use client";

import React, { useState } from "react";

import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { deepOrange } from "@mui/material/colors";

import styles from "./styles/Navbar.module.css";

const SIGN_OUT = "Sign out";

export default function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  function handleAvatarClick(event) {
    setAnchorEl(event.currentTarget);
  }

  function handleClose(option) {
    setAnchorEl(null);
  }

  const profileMenuOptions = ["Your profile", "List users", "Sign out"];

  return (
    <div className={styles.profileMenuContainer}>
      <h1 className={styles.projectTitle}>Price Optimization Tool</h1>

      <Avatar
        onClick={handleAvatarClick}
        sx={{ bgcolor: deepOrange[500], cursor: "pointer" }}
        alt="Dinesh Balotiya"
      >
        D
      </Avatar>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        PaperProps={{
          className: styles.profileMenu,
        }}
      >
        {profileMenuOptions.map((option) => (
          <MenuItem key={option} onClick={() => handleClose(option)}>
            {option}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
}
