import { Box, Drawer } from "@mui/material";

import { SIDEBAR_WIDTH } from "./Sidebar";
import { BOTTOM_NAV_HEIGHT } from "./BottomNav";

// Generic app frame (side drawer + mobile bottom nav) shared by every app in
// the suite — callers supply their own sidebar/bottomNav content so each app
// (Expense Tracker, Todo, ...) can have a different nav without duplicating
// this layout.
const AppShell = ({ sidebar, bottomNav, children }) => {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Drawer
        variant="permanent"
        open
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: SIDEBAR_WIDTH,
            boxSizing: "border-box",
            borderRight: 1,
            borderColor: "divider",
          },
        }}
      >
        {sidebar}
      </Drawer>

      <Box
        component="main"
        sx={{
          flex: 1,
          minWidth: 0,
          ml: { xs: 0, md: `${SIDEBAR_WIDTH}px` },
          pb: { xs: `${BOTTOM_NAV_HEIGHT + 24}px`, md: 0 },
        }}
      >
        {children}
      </Box>

      {bottomNav}
    </Box>
  );
};

export default AppShell;
