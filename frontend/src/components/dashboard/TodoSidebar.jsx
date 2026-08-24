import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { Avatar, Box, IconButton, ListItemIcon, Menu, MenuItem, Typography, useTheme } from "@mui/material";

import LogoutIcon from "@mui/icons-material/Logout";
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LockResetIcon from "@mui/icons-material/LockReset";
import AppsRoundedIcon from "@mui/icons-material/AppsRounded";

import { useColorMode } from "../../hooks/useColorMode";
import ChangePasswordDialog from "../auth/ChangePasswordDialog";

const NAV_ITEMS = [{ label: "Board", to: "/todos", icon: ChecklistRoundedIcon, end: true }];

const TodoSidebar = ({ user, onLogout }) => {
  const mode = useTheme().palette.mode;
  const { toggleMode } = useColorMode();
  const location = useLocation();
  const [accountAnchor, setAccountAnchor] = useState(null);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", p: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 4 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2.5,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "primary.main",
            color: "primary.contrastText",
          }}
        >
          <ChecklistRoundedIcon />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 800, flex: 1 }}>
          Todo
        </Typography>

        <IconButton size="small" component={Link} to="/" aria-label="Switch app">
          <AppsRoundedIcon fontSize="small" />
        </IconButton>

        <IconButton
          size="small"
          onClick={toggleMode}
          aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        >
          {mode === "dark" ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
        </IconButton>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, mb: 3 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = item.end
            ? location.pathname === item.to
            : location.pathname.startsWith(item.to);

          return (
            <Box
              key={item.to}
              component={Link}
              to={item.to}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                px: 1.5,
                py: 1,
                borderRadius: 2.5,
                textDecoration: "none",
                fontWeight: 600,
                fontSize: 14,
                transition: "background-color 0.15s, color 0.15s",
                bgcolor: isActive ? "secondary.main" : "transparent",
                color: isActive ? "secondary.contrastText" : "text.secondary",
                "&:hover": { bgcolor: isActive ? "secondary.main" : "action.hover" },
              }}
            >
              <item.icon fontSize="small" />
              {item.label}
            </Box>
          );
        })}
      </Box>

      <Box sx={{ flex: 1 }} />

      <Box
        component="button"
        onClick={(event) => setAccountAnchor(event.currentTarget)}
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          p: 1.5,
          borderRadius: 3,
          bgcolor: "action.hover",
          border: 0,
          cursor: "pointer",
          font: "inherit",
          textAlign: "left",
          color: "inherit",
          transition: "background-color 0.15s",
          "&:hover": { bgcolor: "action.selected" },
        }}
      >
        <Avatar sx={{ bgcolor: "primary.main", fontWeight: 700 }}>
          {user?.name?.[0]?.toUpperCase() || "U"}
        </Avatar>

        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }} noWrap>
            {user?.name || "User"}
          </Typography>

          <Typography variant="caption" color="text.secondary" noWrap sx={{ display: "block" }}>
            {user?.email}
          </Typography>
        </Box>

        <ExpandMoreIcon fontSize="small" sx={{ color: "text.disabled", flexShrink: 0 }} />
      </Box>

      <Menu
        anchorEl={accountAnchor}
        open={Boolean(accountAnchor)}
        onClose={() => setAccountAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <MenuItem
          onClick={() => {
            setChangePasswordOpen(true);
            setAccountAnchor(null);
          }}
        >
          <ListItemIcon>
            <LockResetIcon fontSize="small" />
          </ListItemIcon>
          Change password
        </MenuItem>

        <MenuItem
          onClick={() => {
            setAccountAnchor(null);
            onLogout();
          }}
        >
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          Logout
        </MenuItem>
      </Menu>

      <ChangePasswordDialog open={changePasswordOpen} onClose={() => setChangePasswordOpen(false)} />
    </Box>
  );
};

export default TodoSidebar;
