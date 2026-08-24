import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
  Avatar,
  Box,
  Button,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";

import LogoutIcon from "@mui/icons-material/Logout";
import SavingsIcon from "@mui/icons-material/Savings";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import LockResetIcon from "@mui/icons-material/LockReset";
import AppsRoundedIcon from "@mui/icons-material/AppsRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";

import { colorForCategory } from "../../theme";
import { useColorMode } from "../../hooks/useColorMode";
import { iconForCategory } from "../../utils/categoryIcons";
import { formatMoney } from "../../utils/money";
import ChangePasswordDialog from "../auth/ChangePasswordDialog";

const SIDEBAR_WIDTH = 288;

const NAV_ITEMS = [
  { label: "Home", to: "/dashboard", icon: HomeRoundedIcon, end: true },
  { label: "Insights", to: "/dashboard/insights", icon: InsightsRoundedIcon },
  { label: "Calendar", to: "/dashboard/calendar", icon: CalendarMonthRoundedIcon },
  { label: "Family", to: "/dashboard/family", icon: GroupsRoundedIcon },
];

const Sidebar = ({ user, categories, categoryTotals, onAddCategory, onDeleteCategory, onLogout }) => {
  const mode = useTheme().palette.mode;
  const { toggleMode } = useColorMode();
  const location = useLocation();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [accountAnchor, setAccountAnchor] = useState(null);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);

  const sortedCategories = [...categories].sort(
    (a, b) => (categoryTotals[b.id] || 0) - (categoryTotals[a.id] || 0),
  );

  const handleAdd = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    await onAddCategory(name.trim());

    setName("");
    setAdding(false);
  };

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        p: 3,
      }}
    >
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
          <SavingsIcon />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 800, flex: 1 }}>
          Spendly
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
          mb: 3,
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

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ fontWeight: 700, letterSpacing: 1 }}
        >
          Categories
        </Typography>

        <IconButton size="small" onClick={() => setAdding((current) => !current)}>
          {adding ? <CloseIcon fontSize="small" /> : <AddIcon fontSize="small" />}
        </IconButton>
      </Box>

      {adding && (
        <Box component="form" onSubmit={handleAdd} sx={{ display: "flex", gap: 1, mt: 1, mb: 1 }}>
          <TextField
            autoFocus
            size="small"
            placeholder="New category"
            value={name}
            onChange={(event) => setName(event.target.value)}
            fullWidth
          />

          <Button type="submit" variant="contained" size="small">
            Add
          </Button>
        </Box>
      )}

      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, mt: 1, overflowY: "auto", flex: 1, minHeight: 0 }}>
        {sortedCategories.map((category) => {
          const Icon = iconForCategory(category.name);
          const total = categoryTotals[category.id] || 0;

          return (
            <Box
              key={category.id}
              className="category-row"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.25,
                px: 1,
                py: 0.75,
                borderRadius: 2,
                "&:hover .delete-btn": { opacity: 1 },
              }}
            >
              <Box
                sx={{
                  width: 28,
                  height: 28,
                  borderRadius: "9px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: `${colorForCategory(category.id, mode)}1f`,
                  color: colorForCategory(category.id, mode),
                  flexShrink: 0,
                }}
              >
                <Icon sx={{ fontSize: 15 }} />
              </Box>

              <Typography variant="body2" noWrap sx={{ flex: 1 }}>
                {category.name}
              </Typography>

              <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                {formatMoney(total)}
              </Typography>

              <IconButton
                size="small"
                className="delete-btn"
                onClick={() => onDeleteCategory(category.id)}
                sx={{ opacity: 0, transition: "opacity 0.15s", ml: 0.25 }}
                aria-label={`Delete ${category.name}`}
              >
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default Sidebar;
export { SIDEBAR_WIDTH };
