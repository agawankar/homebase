import { Avatar, Box, Button, Divider, Paper, Typography } from "@mui/material";

import LogoutIcon from "@mui/icons-material/Logout";
import ChecklistIcon from "@mui/icons-material/Checklist";

import { stageColors, stageLabels } from "../../theme";

const SIDEBAR_WIDTH = 264;

const Sidebar = ({ user, counts, onLogout }) => {
  return (
    <Paper
      elevation={0}
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        height: "100vh",
        position: "sticky",
        top: 0,
        display: "flex",
        flexDirection: "column",
        borderRadius: 0,
        borderRight: 1,
        borderColor: "divider",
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
          <ChecklistIcon />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 800 }}>
          Flowdo
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          p: 1.5,
          borderRadius: 3,
          bgcolor: "action.hover",
          mb: 3,
        }}
      >
        <Avatar sx={{ bgcolor: "primary.main", fontWeight: 700 }}>
          {user?.name?.[0]?.toUpperCase() || "U"}
        </Avatar>

        <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }} noWrap>
            {user?.name || "User"}
          </Typography>

          <Typography variant="caption" color="text.secondary" noWrap sx={{ display: "block" }}>
            {user?.email}
          </Typography>
        </Box>
      </Box>

      <Typography
        variant="overline"
        color="text.secondary"
        sx={{ fontWeight: 700, letterSpacing: 1 }}
      >
        Board
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, mt: 1 }}>
        {Object.keys(stageLabels).map((key) => (
          <Box
            key={key}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              px: 1.5,
              py: 1,
              borderRadius: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  bgcolor: stageColors[key],
                }}
              />

              <Typography variant="body2">{stageLabels[key]}</Typography>
            </Box>

            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 700 }}>
              {counts[key] ?? 0}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ flex: 1 }} />

      <Divider sx={{ mb: 2 }} />

      <Button
        variant="outlined"
        color="inherit"
        onClick={onLogout}
        startIcon={<LogoutIcon />}
        sx={{ justifyContent: "flex-start" }}
      >
        Logout
      </Button>
    </Paper>
  );
};

export default Sidebar;
export { SIDEBAR_WIDTH };
