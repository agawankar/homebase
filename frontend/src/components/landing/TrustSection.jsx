import { Link as RouterLink } from "react-router-dom";

import { Box, Button, Container, Grid, Typography } from "@mui/material";

import RedeemIcon from "@mui/icons-material/Redeem";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import CategoryIcon from "@mui/icons-material/Category";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import InsightsIcon from "@mui/icons-material/Insights";
import PublicIcon from "@mui/icons-material/Public";

import { accentColor } from "../../theme";
import { useAuth } from "../../context/AuthContext";

const FEATURES = [
  { icon: RedeemIcon, label: "Free forever", description: "No subscription, no paywalled features." },
  { icon: CategoryIcon, label: "Custom categories", description: "Presets plus your own, unlimited." },
  { icon: CalendarMonthIcon, label: "Full history", description: "Every month you've tracked, always there." },
  { icon: InsightsIcon, label: "Real insights", description: "Trends and breakdowns, not just a list." },
  { icon: DarkModeIcon, label: "Dark mode", description: "Easy on the eyes, day or night." },
  { icon: PublicIcon, label: "Works anywhere", description: "Any modern browser, any device." },
];

const TrustSection = () => {
  const { user } = useAuth();

  return (
    <Box sx={{ bgcolor: "#0d0d0d", py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg" sx={{ textAlign: "center" }}>
        <Typography variant="h3" sx={{ color: "#fff", fontWeight: 800, fontSize: { xs: 26, md: 34 } }}>
          Built to be trusted,
          <br />
          <Box component="span" sx={{ color: accentColor }}>
            simple to use
          </Box>
        </Typography>

        <Grid container spacing={2} sx={{ mt: 4 }}>
          {FEATURES.map((feature) => {
            const Icon = feature.icon;

            return (
              <Grid key={feature.label} size={{ xs: 12, sm: 6, md: 4 }}>
                <Box
                  sx={{
                    bgcolor: "#151517",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 3,
                    p: 3,
                    height: "100%",
                    textAlign: "left",
                  }}
                >
                  <Icon sx={{ color: accentColor, mb: 1.5 }} />

                  <Typography sx={{ color: "#fff", fontWeight: 700 }}>{feature.label}</Typography>

                  <Typography sx={{ color: "rgba(255,255,255,0.55)", fontSize: 14, mt: 0.5 }}>
                    {feature.description}
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>

        <Button
          component={RouterLink}
          to={user ? "/dashboard" : "/register"}
          variant="contained"
          size="large"
          sx={{
            mt: 5,
            bgcolor: accentColor,
            color: "#101012",
            px: 4,
            "&:hover": { bgcolor: "#b0e635" },
          }}
        >
          {user ? "Go to dashboard" : "Get started free"}
        </Button>
      </Container>
    </Box>
  );
};

export default TrustSection;
