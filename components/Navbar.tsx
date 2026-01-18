"use client";

import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";



const pages = ["Products", "Pricing", "Blog"];
const settings = ["Profile", "Account", "Dashboard", "Logout"];

export default function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] =
    React.useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] =
    React.useState<null | HTMLElement>(null);

  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ position: "relative" }}>

  
  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
    <Typography
      variant="h6"
      noWrap
      sx={{
        fontFamily: "monospace",
        fontWeight: 700,
        letterSpacing: ".25rem",
      }}
    >
      Savaari
    </Typography>
  </Box>

  {/* CENTER: Menu */}
  <Box
    sx={{
      position: "absolute",
      left: "50%",
      transform: "translateX(-50%)",
      display: { xs: "none", md: "flex" },
      gap: 2,
    }}
  >
    {pages.map((page) => (
      <Button key={page} sx={{ color: "white" }}>
        {page}
      </Button>
    ))}
  </Box>
  

  {/* RIGHT: Avatar */}
  <Box sx={{ ml: "auto" }}>
    <Tooltip title="Open settings">
      <IconButton onClick={(e) => setAnchorElUser(e.currentTarget)}>
        <Avatar sx={{ bgcolor: "#bdbdbd", width: 36, height: 36 }}>
          R
        </Avatar>
      </IconButton>
    </Tooltip>
  </Box>

</Toolbar>

      </Container>
    </AppBar>
  );
}