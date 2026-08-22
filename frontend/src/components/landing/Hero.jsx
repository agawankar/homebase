import { Link as RouterLink } from "react-router-dom";

import { Box, Button, Container, Paper, Stack, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { accentColor } from "../../theme";
import { useAuth } from "../../context/AuthContext";

const STATS = [
  { value: "11", label: "Built-in categories" },
  { value: "100%", label: "Free, no subscription" },
  { value: "∞", label: "Months of history" },
];

const PreviewCard = () => (
  <Paper
    elevation={0}
    sx={{
      mt: 6,
      mx: "auto",
      maxWidth: 560,
      bgcolor: "#151517",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 4,
      p: { xs: 2.5, sm: 3.5 },
      display: "flex",
      alignItems: "center",
      gap: 3,
      flexWrap: "wrap",
      justifyContent: "center",
    }}
  >
    <Box sx={{ position: "relative", width: 132, height: 132, flexShrink: 0 }}>
      <svg width={132} height={132} viewBox="0 0 132 132">
        <circle cx={66} cy={66} r={54} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={16} />
        <circle
          cx={66}
          cy={66}
          r={54}
          fill="none"
          stroke={accentColor}
          strokeWidth={16}
          strokeLinecap="round"
          strokeDasharray={2 * Math.PI * 54}
          strokeDashoffset={2 * Math.PI * 54 * 0.28}
          transform="rotate(-90 66 66)"
        />
      </svg>
      <Box sx={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: 22 }}>₹18,240</Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.55)", fontSize: 11 }}>Safe to spend</Typography>
      </Box>
    </Box>

    <Stack gap={1.25} sx={{ minWidth: 180 }}>
      {[
        { label: "Groceries", value: "₹4,120", color: "#eda100" },
        { label: "Travel", value: "₹2,860", color: "#1baf7a" },
        { label: "EMI", value: "₹6,000", color: accentColor },
      ].map((row) => (
        <Stack key={row.label} direction="row" alignItems="center" gap={1.25}>
          <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: row.color }} />
          <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: 13, flex: 1 }}>{row.label}</Typography>
          <Typography sx={{ color: "#fff", fontSize: 13, fontWeight: 700 }}>{row.value}</Typography>
        </Stack>
      ))}
    </Stack>
  </Paper>
);

const Hero = () => {
  const { user } = useAuth();

  return (
    <Box sx={{ bgcolor: "#0d0d0d", pt: { xs: 6, md: 10 }, pb: { xs: 8, md: 12 } }}>
      <Container maxWidth="md" sx={{ textAlign: "center" }}>
        <Typography
          variant="h2"
          sx={{
            color: "#fff",
            fontWeight: 800,
            fontSize: { xs: 34, sm: 44, md: 54 },
            lineHeight: 1.15,
            letterSpacing: -1,
          }}
        >
          Track spends. Budget smart.
          <br />
          Save more, with{" "}
          <Box component="span" sx={{ color: accentColor }}>
            spendly
          </Box>
        </Typography>

        <Typography sx={{ color: "rgba(255,255,255,0.6)", mt: 2.5, fontSize: 17 }}>
          A free monthly expense tracker — log spending by category, watch trends month over
          month, and always know what's safe to spend.
        </Typography>

        <Button
          component={RouterLink}
          to={user ? "/dashboard" : "/register"}
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{
            mt: 4,
            bgcolor: "#fff",
            color: "#101012",
            px: 3.5,
            py: 1.25,
            fontSize: 16,
            "&:hover": { bgcolor: "#e8e8e8" },
          }}
        >
          {user ? "Go to dashboard" : "Get started free"}
        </Button>

        <PreviewCard />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          gap={2}
          justifyContent="center"
          sx={{ mt: 6 }}
        >
          {STATS.map((stat) => (
            <Box
              key={stat.label}
              sx={{
                bgcolor: "#151517",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 4,
                px: 4,
                py: 2.5,
                flex: 1,
              }}
            >
              <Typography sx={{ color: accentColor, fontWeight: 800, fontSize: 26 }}>
                {stat.value}
              </Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 13, mt: 0.5 }}>
                {stat.label}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
};

export default Hero;
