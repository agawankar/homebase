import { Box, Typography } from "@mui/material";

import { priorityColors } from "../../theme";

const ORDER = ["HIGH", "MEDIUM", "LOW"];

const LABELS = {
  HIGH: "High",
  MEDIUM: "Medium",
  LOW: "Low",
};

const PriorityBreakdown = ({ todos }) => {
  const counts = ORDER.reduce((acc, key) => {
    acc[key] = todos.filter((todo) => todo.priority === key).length;
    return acc;
  }, {});

  const max = Math.max(1, ...ORDER.map((key) => counts[key]));

  return (
    <Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
        By priority
      </Typography>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
        {ORDER.map((key) => {
          const value = counts[key];
          const widthPct = (value / max) * 100;

          return (
            <Box key={key} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ width: 56, flexShrink: 0 }}
              >
                {LABELS[key]}
              </Typography>

              <Box
                sx={{
                  flex: 1,
                  height: 12,
                  borderRadius: 999,
                  bgcolor: "action.hover",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    width: `${widthPct}%`,
                    minWidth: value > 0 ? 12 : 0,
                    height: "100%",
                    borderRadius: 999,
                    bgcolor: priorityColors[key],
                    transition: "width 0.4s ease",
                  }}
                />
              </Box>

              <Typography
                variant="body2"
                sx={{ width: 20, textAlign: "right", fontWeight: 700 }}
              >
                {value}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default PriorityBreakdown;
