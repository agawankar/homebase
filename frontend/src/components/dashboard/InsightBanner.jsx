import { Paper, Typography } from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/Error";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const InsightBanner = ({ totalIncome, totalExpense }) => {
  if (totalIncome <= 0) {
    return null;
  }

  const usedFraction = totalExpense / totalIncome;

  let insight = null;

  if (usedFraction > 1) {
    const overPct = Math.round((usedFraction - 1) * 100);
    insight = {
      tone: "error",
      icon: ErrorOutlineIcon,
      message: `You've spent ${overPct}% more than you earned this month.`,
    };
  } else if (usedFraction >= 0.75) {
    const pct = Math.round(usedFraction * 100);
    insight = {
      tone: "warning",
      icon: WarningAmberIcon,
      message: `You've used ${pct}% of this month's income already.`,
    };
  }

  if (!insight) {
    return null;
  }

  const Icon = insight.icon;

  return (
    <Paper
      elevation={0}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        p: 1.75,
        borderRadius: 3,
        bgcolor: `${insight.tone}.main`,
        color: `${insight.tone}.contrastText`,
        mb: 2,
      }}
    >
      <Icon />

      <Typography variant="body2" sx={{ fontWeight: 600 }}>
        {insight.message}
      </Typography>
    </Paper>
  );
};

export default InsightBanner;
