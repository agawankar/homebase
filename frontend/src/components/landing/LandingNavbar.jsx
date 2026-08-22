import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";

import { Box, Button, Container, Drawer, IconButton, Link, Stack } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SavingsIcon from "@mui/icons-material/Savings";

import { accentColor } from "../../theme";
import { useAuth } from "../../context/AuthContext";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

const LandingNavbar = () => {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Box sx={{ position: "sticky", top: 0, zIndex: 10, py: 2, bgcolor: "transparent" }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            bgcolor: "#101012",
            borderRadius: 999,
            px: { xs: 2, md: 3 },
            py: 1.25,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
          }}
        >
          <Stack direction="row" alignItems="center" gap={1}>
            <Box
              sx={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                bgcolor: accentColor,
                color: "#101012",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SavingsIcon sx={{ fontSize: 17 }} />
            </Box>
            <Box component="span" sx={{ color: "#fff", fontWeight: 800 }}>
              spendly
            </Box>
          </Stack>

          <Stack direction="row" gap={4} sx={{ display: { xs: "none", md: "flex" } }}>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                underline="none"
                sx={{ color: "rgba(255,255,255,0.75)", fontSize: 14, "&:hover": { color: "#fff" } }}
              >
                {link.label}
              </Link>
            ))}
          </Stack>

          <Stack direction="row" alignItems="center" gap={1.5} sx={{ display: { xs: "none", md: "flex" } }}>
            {!user && (
              <Link
                component={RouterLink}
                to="/login"
                underline="none"
                sx={{ color: "rgba(255,255,255,0.75)", fontSize: 14, "&:hover": { color: "#fff" } }}
              >
                Login
              </Link>
            )}

            <Button
              component={RouterLink}
              to={user ? "/dashboard" : "/register"}
              variant="contained"
              size="small"
              sx={{
                bgcolor: accentColor,
                color: "#101012",
                "&:hover": { bgcolor: "#b0e635" },
              }}
            >
              {user ? "Go to dashboard" : "Get started"}
            </Button>
          </Stack>

          <IconButton
            onClick={() => setMenuOpen(true)}
            sx={{ display: { xs: "flex", md: "none" }, color: "#fff" }}
            aria-label="Open menu"
          >
            <MenuIcon />
          </IconButton>
        </Box>
      </Container>

      <Drawer anchor="right" open={menuOpen} onClose={() => setMenuOpen(false)}>
        <Box sx={{ width: 240, p: 3, display: "flex", flexDirection: "column", gap: 2 }}>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} underline="none" onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}

          {!user && (
            <Link component={RouterLink} to="/login" underline="none">
              Login
            </Link>
          )}

          <Button
            component={RouterLink}
            to={user ? "/dashboard" : "/register"}
            variant="contained"
            fullWidth
          >
            {user ? "Go to dashboard" : "Get started"}
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
};

export default LandingNavbar;
