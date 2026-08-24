import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

export const BOTTOM_NAV_HEIGHT = 64;

// tabs: [{ value: "/path", label, icon: MuiIconComponent }] — each app in
// the suite passes its own set so this component stays app-agnostic.
const BottomNav = ({ tabs }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const current = tabs.find((tab) => tab.value === location.pathname)?.value || tabs[0]?.value;

  return (
    <Paper
      elevation={0}
      sx={{
        display: { xs: "block", md: "none" },
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        borderTop: 1,
        borderColor: "divider",
        zIndex: (theme) => theme.zIndex.appBar,
      }}
    >
      <BottomNavigation
        showLabels
        value={current}
        onChange={(event, value) => navigate(value)}
        sx={{ height: BOTTOM_NAV_HEIGHT, bgcolor: "background.paper" }}
      >
        {tabs.map((tab) => (
          <BottomNavigationAction
            key={tab.value}
            value={tab.value}
            label={tab.label}
            icon={<tab.icon />}
            sx={{
              minWidth: 0,
              color: "text.secondary",
              "&.Mui-selected": { color: "secondary.main" },
            }}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
};

export default BottomNav;
