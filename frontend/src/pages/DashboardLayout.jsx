import { Outlet } from "react-router-dom";
import { Alert, Snackbar } from "@mui/material";

import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";

import AppShell from "../components/dashboard/AppShell";
import Sidebar from "../components/dashboard/Sidebar";
import BottomNav from "../components/dashboard/BottomNav";
import { useAuth } from "../hooks/useAuth";
import { useMonthData } from "../hooks/useMonthData";

const TABS = [
  { value: "/dashboard", label: "Home", icon: HomeRoundedIcon },
  { value: "/dashboard/insights", label: "Insights", icon: InsightsRoundedIcon },
  { value: "/dashboard/calendar", label: "Calendar", icon: CalendarMonthRoundedIcon },
  { value: "/dashboard/family", label: "Family", icon: GroupsRoundedIcon },
];

// Route element for /dashboard/* — owns the month-scoped data shared by
// Home/Insights/Calendar via <Outlet context={...} />; Family fetches its
// own data separately since it isn't month-scoped.
const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const data = useMonthData();

  return (
    <AppShell
      sidebar={
        <Sidebar
          user={user}
          categories={data.categories}
          categoryTotals={data.categoryTotals}
          onAddCategory={data.handleAddCategory}
          onDeleteCategory={data.handleDeleteCategory}
          onLogout={logout}
        />
      }
      bottomNav={<BottomNav tabs={TABS} />}
    >
      <Outlet context={data} />

      <Snackbar open={Boolean(data.error)} autoHideDuration={4000} onClose={data.clearError}>
        <Alert severity="error" onClose={data.clearError} sx={{ width: "100%" }}>
          {data.error}
        </Alert>
      </Snackbar>
    </AppShell>
  );
};

export default DashboardLayout;
