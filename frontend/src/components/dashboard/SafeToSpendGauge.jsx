import { Box, Paper, Typography, useTheme } from "@mui/material";

import { chartTokens, moneyColors } from "../../theme";
import { formatMoney, monthLabel } from "../../utils/money";
import { useCountUp } from "../../utils/useCountUp";

const SIZE = 176;
const STROKE = 18;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const SafeToSpendGauge = ({ totalIncome, totalExpense, month }) => {
  const mode = useTheme().palette.mode;
  const balance = totalIncome - totalExpense;
  const animatedBalance = useCountUp(balance);

  const isOver = balance < 0;
  const remainingFraction = totalIncome > 0 ? Math.max(0, Math.min(1, balance / totalIncome)) : 0;
  const arcFraction = isOver ? 1 : remainingFraction;
  const dash = arcFraction * CIRCUMFERENCE;
  const color = isOver ? moneyColors.expense : moneyColors.income;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 1,
        height: "100%",
        justifyContent: "center",
      }}
    >
      <Box sx={{ position: "relative", width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Safe to spend">
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={chartTokens(mode).track}
            strokeWidth={STROKE}
          />

          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RADIUS}
            fill="none"
            stroke={color}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE - dash}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            style={{ transition: "stroke-dashoffset 0.5s ease" }}
          />
        </svg>

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            px: 2,
          }}
        >
          <Typography
            variant="h5"
            sx={{ fontWeight: 800, lineHeight: 1.1, color: isOver ? "error.main" : "text.primary" }}
          >
            {formatMoney(Math.abs(animatedBalance))}
          </Typography>

          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
            {isOver ? "Over budget" : "Safe to spend"}
          </Typography>
        </Box>
      </Box>

      <Typography variant="caption" color="text.disabled">
        {monthLabel(month)}
      </Typography>
    </Paper>
  );
};

export default SafeToSpendGauge;
