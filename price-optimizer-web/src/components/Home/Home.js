"use client";

import React from "react";
import Link from "next/link";
import {
  Box,
  Container,
  Typography,
  Card,
  CardActionArea,
  Grid,
  Stack,
  IconButton,
} from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeMosaicRoundedIcon from "@mui/icons-material/AutoAwesomeMosaicRounded";
import Groups2RoundedIcon from "@mui/icons-material/Groups2Rounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";

export default function Home() {
  return (
    <Box sx={{ minHeight: "100dvh", bgcolor: "background.default", display: "grid", gridTemplateRows: "auto 1fr" }}>
      {/* Top gradient hero */}
      <Box
        sx={{
          background: "linear-gradient(180deg, #1f1f1f, #2d2d2d)",
          color: "white",
          borderRadius: { xs: 0, md: 3 },
          mx: { xs: 0, md: 1.5 },
          my: { xs: 0, md: 1.5 },
          px: { xs: 2, md: 4 },
          py: { xs: 6, md: 10 },
        }}
      >
        {/* Logo placeholder */}
        <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, letterSpacing: 2, display: "inline-flex", alignItems: "center", gap: 1 }}>
            BCG
            <Box component="span" sx={{ width: 12, height: 12, borderRadius: "3px", bgcolor: "#22d3a6", display: "inline-block" }} />
            X
          </Typography>
        </Box>

        <Typography variant="h3" align="center" sx={{ fontWeight: 700, mb: 1 }}>
          Price Optimization Tool
        </Typography>
        <Typography variant="body1" align="center" sx={{ opacity: 0.9, maxWidth: 720, mx: "auto" }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </Typography>
      </Box>

      {/* Feature cards */}
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
        <Grid container spacing={4} justifyContent="center">
          <Grid item xs={12} sm={10} md={6}>
            <FeatureCard
              href="/product-price-optimization"
              icon={<AutoAwesomeMosaicRoundedIcon sx={{ fontSize: 44, color: "text.primary" }} />}
              title="Create and Manage Product"
              desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
            />
          </Grid>

          <Grid item xs={12} sm={10} md={6}>
            <FeatureCard
              href="/product-price-optimization"
              icon={
                <Stack direction="row" spacing={1} alignItems="center">
                  <Groups2RoundedIcon sx={{ fontSize: 36, color: "text.primary" }} />
                  <TrendingUpRoundedIcon sx={{ fontSize: 28, color: "text.primary", mt: "-2px" }} />
                </Stack>
              }
              title="Pricing Optimization"
              desc="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function FeatureCard({ href, icon, title, desc }) {
  return (
    <Card
      elevation={2}
      sx={{
        borderRadius: 3,
        "&:hover": { boxShadow: 8, transform: "translateY(-2px)" },
        transition: "box-shadow .2s ease, transform .2s ease",
      }}
    >
      <Link href={href} style={{ textDecoration: "none" }}>
        {/* ⬇️ avoid nested <button> */}
        <CardActionArea component="div" sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Box>{icon}</Box>

            <Stack spacing={1}>
              <Typography variant="h5" sx={{ fontWeight: 800, lineHeight: 1.2 }}>
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {desc}
              </Typography>
            </Stack>

            <Box sx={{ mt: 1, display: "flex", justifyContent: "flex-start" }}>
              {/* ⬇️ render as <span>, not <button> */}
              <IconButton
                component="span"
                disableRipple
                sx={{
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  "&:hover": { bgcolor: "action.hover" },
                }}
                aria-label="Open"
              >
                <ArrowForwardRoundedIcon />
              </IconButton>
            </Box>
          </Stack>
        </CardActionArea>
      </Link>
    </Card>
  );
}
