"use client";

import React, { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Divider,
  IconButton,
  InputAdornment,
  Link as MuiLink,
} from "@mui/material";
import { useRouter } from "next/navigation";
import ApiManager from "@/core/api-manager";

import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function LandingPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    password2: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setFormData((s) => ({ ...s, [e.target.name]: e.target.value }));

  const validate = () => {
    const temp = {};
    if (!formData.email) temp.email = "Email is required";
    if (!formData.password) temp.password = "Password is required";
    if (!isLogin) {
      if (!formData.first_name) temp.first_name = "First name is required";
      if (!formData.last_name) temp.last_name = "Last name is required";
      if (formData.password !== formData.password2)
        temp.password2 = "Passwords do not match";
    }
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      if (isLogin) {
        const { user, access, refresh } = await ApiManager.loginUser({
          email: formData.email,
          password: formData.password,
        });
        localStorage.setItem("access", access || "");
        localStorage.setItem("refresh", refresh || "");
        localStorage.setItem("user", JSON.stringify(user || {}));
        router.push("/home");
      } else {
        const payload = {
          email: formData.email,
          password: formData.password,
          password2: formData.password2,
          first_name: formData.first_name,
          last_name: formData.last_name,
        };
        await ApiManager.createUser(payload);
        setIsLogin(true);
      }
    } catch (err) {
      console.error(err);
      alert(err?.detail || "Something went wrong");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        px: 2,
        // background gradient
        background:
          "radial-gradient(60% 120% at 10% 10%, #1f2937 0%, #111827 60%, #0b1220 100%)",
      }}
    >
      <Container maxWidth="xs" disableGutters>
        <Paper
          elevation={8}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 3,
            backdropFilter: "blur(6px)",
            backgroundColor: "rgba(255,255,255,0.9)",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.6)",
          }}
        >
          {/* Logo / Title */}
          <Stack alignItems="center" spacing={1} mb={2}>
            <Typography
              variant="overline"
              sx={{ letterSpacing: 3, color: "text.secondary" }}
            >
              B C G
            </Typography>
            <Typography variant="h5" fontWeight={800}>
              {isLogin ? "Login" : "Create your account"}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              textAlign="center"
            >
              Access the Price Optimization Tool
            </Typography>
          </Stack>

          <Stack spacing={2.2}>
            {!isLogin && (
              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <TextField
                  label="First name"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  error={!!errors.first_name}
                  helperText={errors.first_name}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutlineIcon />
                      </InputAdornment>
                    ),
                  }}
                />
                <TextField
                  label="Last name"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  error={!!errors.last_name}
                  helperText={errors.last_name}
                  fullWidth
                />
              </Stack>
            )}

            <TextField
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <MailOutlineIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleChange}
              error={!!errors.password}
              helperText={errors.password}
              fullWidth
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlinedIcon />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword((s) => !s)}
                      edge="end"
                      aria-label="toggle password visibility"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {!isLogin && (
              <TextField
                label="Confirm Password"
                name="password2"
                type={showPassword ? "text" : "password"}
                value={formData.password2}
                onChange={handleChange}
                error={!!errors.password2}
                helperText={errors.password2}
                fullWidth
              />
            )}

            <Button
              onClick={handleSubmit}
              variant="contained"
              size="large"
              sx={{
                py: 1.1,
                borderRadius: 2,
                fontWeight: 700,
                textTransform: "none",
                boxShadow:
                  "0 6px 16px rgba(37,99,235,0.35), inset 0 1px 0 rgba(255,255,255,0.3)",
              }}
              disableElevation
              fullWidth
            >
              {isLogin ? "Login" : "Create Account"}
            </Button>

            <Divider>or</Divider>

            <Button
              variant="outlined"
              size="large"
              sx={{ py: 1.05, borderRadius: 2, textTransform: "none" }}
              fullWidth
              onClick={() => setIsLogin((s) => !s)}
            >
              {isLogin ? "Sign up" : "Back to Login"}
            </Button>

            <Typography variant="caption" color="text.secondary" textAlign="center">
              By continuing, you agree to our{" "}
              <MuiLink href="#" underline="hover">
                Terms of Service
              </MuiLink>{" "}
              and{" "}
              <MuiLink href="#" underline="hover">
                Privacy Policy
              </MuiLink>
              .
            </Typography>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
