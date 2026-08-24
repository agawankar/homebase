import { Box, Typography, useTheme } from "@mui/material";

import { chartTokens, stageColors } from "../../theme";

const SIZE = 132;
const STROKE = 12;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const CompletionRing = ({ total, completed }) => {
  const mode = useTheme().palette.mode;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const offset = CIRCUMFERENCE * (1 - pct / 100);

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
      <Box sx={{ position: "relative", width: SIZE, height: SIZE, flexShrink: 0 }}>
        <svg
          width={SIZE}
          height={SIZE}
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          role="img"
          aria-label={`${pct}% of todos completed`}
        >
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
            stroke={stageColors.DONE}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={offset}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            style={{ transition: "stroke-dashoffset 0.4s ease" }}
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
          }}
        >
          <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1 }}>
            {pct}%
          </Typography>
        </Box>
      </Box>

      <Box>
        <Typography variant="body2" color="text.secondary">
          Overall completion
        </Typography>

        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {completed} of {total} done
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {total - completed} still open
        </Typography>
      </Box>
    </Box>
  );
};

export default CompletionRing;
