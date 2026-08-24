import { Box, LinearProgress, Typography } from "@mui/material";

import { formatMoney } from "../../utils/money";
import { useCountUp } from "../../utils/useCountUp";

// The lime "TOTAL SPENT" hero card from the Home screen reference —
// progress bar is spend-vs-income (there's no separate budget concept).
const HeroSpendCard = ({ totalSpent, income, saved, txnCount, periodLabel }) => {
  const animatedSpent = useCountUp(totalSpent);
  const pct = income > 0 ? Math.min(100, (totalSpent / income) * 100) : 0;

  const stats = [
    { label: "Income", value: formatMoney(income) },
    { label: "Saved", value: formatMoney(saved) },
    { label: "Txns", value: txnCount },
  ];

  return (
    <Box sx={{ bgcolor: "secondary.main", color: "secondary.contrastText", borderRadius: 4, p: 3 }}>
      <Typography
        variant="caption"
        sx={{ fontWeight: 700, letterSpacing: 1, opacity: 0.7, textTransform: "uppercase" }}
      >
        Total spent · {periodLabel}
      </Typography>

      <Typography variant="h3" sx={{ fontWeight: 800, mt: 0.5, mb: 2, fontSize: { xs: 34, sm: 40 } }}>
        {formatMoney(animatedSpent)}
      </Typography>

      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.75 }}>
        <Typography variant="caption" sx={{ fontWeight: 700, opacity: 0.8 }}>
          {formatMoney(totalSpent)} of {formatMoney(income)}
        </Typography>

        <Typography variant="caption" sx={{ fontWeight: 700, opacity: 0.8 }}>
          {pct.toFixed(0)}% used
        </Typography>
      </Box>

      <LinearProgress
        variant="determinate"
        value={pct}
        sx={{
          height: 6,
          borderRadius: 999,
          bgcolor: "rgba(0,0,0,0.15)",
          "& .MuiLinearProgress-bar": { bgcolor: "rgba(0,0,0,0.85)", borderRadius: 999 },
        }}
      />

      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1, mt: 2.5 }}>
        {stats.map((stat) => (
          <Box key={stat.label} sx={{ bgcolor: "rgba(0,0,0,0.08)", borderRadius: 3, p: 1.25, minWidth: 0 }}>
            <Typography
              variant="caption"
              sx={{ display: "block", fontWeight: 700, opacity: 0.65, textTransform: "uppercase", fontSize: 10 }}
            >
              {stat.label}
            </Typography>

            <Typography variant="subtitle2" sx={{ fontWeight: 800 }} noWrap>
              {stat.value}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default HeroSpendCard;
