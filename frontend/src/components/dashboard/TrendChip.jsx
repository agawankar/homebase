import { Box, Typography } from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

// goodDirection: "up" means an increase is favorable (income), "down" means
// a decrease is favorable (expenses)
const TrendChip = ({ current, previous, goodDirection = "up" }) => {
  if (!previous) {
    return null;
  }

  const change = ((current - previous) / previous) * 100;

  if (!Number.isFinite(change) || Math.abs(change) < 0.5) {
    return (
      <Typography variant="caption" color="text.disabled">
        Flat vs last month
      </Typography>
    );
  }

  const isUp = change > 0;
  const isGood = goodDirection === "up" ? isUp : !isUp;
  const Icon = isUp ? ArrowUpwardIcon : ArrowDownwardIcon;
  const tone = isGood ? "success" : "error";

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.25,
        color: `${tone}.main`,
      }}
    >
      <Icon sx={{ fontSize: 14 }} />

      <Typography variant="caption" sx={{ fontWeight: 700 }}>
        {Math.abs(change).toFixed(0)}%
      </Typography>

      <Typography variant="caption" color="text.disabled">
        vs last month
      </Typography>
    </Box>
  );
};

export default TrendChip;
