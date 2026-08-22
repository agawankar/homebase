import { Box, Typography, useTheme } from "@mui/material";

import { categoricalPalette, chartTokens } from "../../theme";
import { iconForCategory } from "../../utils/categoryIcons";
import { formatMoney } from "../../utils/money";

const MAX_SLOTS = 6;
const SIZE = 128;
const STROKE = 16;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP_PX = 3;

const CategoryBreakdownChart = ({ expenses, categories }) => {
  const mode = useTheme().palette.mode;
  const palette = categoricalPalette(mode);
  const muted = chartTokens(mode).muted;

  const totalsById = expenses.reduce((acc, expense) => {
    acc[expense.categoryId] = (acc[expense.categoryId] || 0) + expense.amount;
    return acc;
  }, {});

  const categoryById = categories.reduce((acc, category) => {
    acc[category.id] = category.name;
    return acc;
  }, {});

  const ranked = Object.entries(totalsById)
    .map(([categoryId, total]) => ({
      id: categoryId,
      name: categoryById[categoryId] || "Unknown",
      total,
    }))
    .sort((a, b) => b.total - a.total);

  const visible = ranked.slice(0, MAX_SLOTS);
  const rest = ranked.slice(MAX_SLOTS);

  if (rest.length > 0) {
    visible.push({
      id: "other",
      name: `Other (${rest.length})`,
      total: rest.reduce((sum, item) => sum + item.total, 0),
    });
  }

  const grandTotal = ranked.reduce((sum, item) => sum + item.total, 0);

  const { segments } = visible.reduce(
    (acc, item, index) => {
      const fraction = grandTotal > 0 ? item.total / grandTotal : 0;
      const dash = fraction * CIRCUMFERENCE;

      acc.segments.push({
        ...item,
        color: item.id === "other" ? muted : palette[index],
        dashArray: `${Math.max(0, dash - GAP_PX)} ${CIRCUMFERENCE}`,
        dashOffset: CIRCUMFERENCE - acc.cumulative,
        share: fraction * 100,
      });
      acc.cumulative += dash;

      return acc;
    },
    { segments: [], cumulative: 0 },
  );

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", mb: 1.5 }}>
        <Typography variant="body2" color="text.secondary">
          Spending by category
        </Typography>

        {grandTotal > 0 && (
          <Typography variant="caption" color="text.disabled">
            {ranked.length} categories
          </Typography>
        )}
      </Box>

      {segments.length === 0 ? (
        <Typography variant="body2" color="text.disabled" sx={{ py: 2 }}>
          No expenses yet this month.
        </Typography>
      ) : (
        <Box sx={{ display: "flex", alignItems: "center", gap: 2.5, flexWrap: "wrap" }}>
          <Box sx={{ position: "relative", width: SIZE, height: SIZE, flexShrink: 0, mx: "auto" }}>
            <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label="Spending by category">
              <circle
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                fill="none"
                stroke={chartTokens(mode).track}
                strokeWidth={STROKE}
              />

              {segments.map((segment) => (
                <circle
                  key={segment.id}
                  cx={SIZE / 2}
                  cy={SIZE / 2}
                  r={RADIUS}
                  fill="none"
                  stroke={segment.color}
                  strokeWidth={STROKE}
                  strokeDasharray={segment.dashArray}
                  strokeDashoffset={segment.dashOffset}
                  transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
                  style={{ transition: "stroke-dasharray 0.4s ease, stroke-dashoffset 0.4s ease" }}
                />
              ))}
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
              <Typography variant="caption" color="text.disabled">
                Total
              </Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                {formatMoney(grandTotal)}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, flex: 1, minWidth: 200 }}>
            {segments.map((segment) => {
              const Icon = iconForCategory(segment.id === "other" ? null : segment.name);

              return (
                <Box key={segment.id} sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                  <Box
                    sx={{
                      width: 30,
                      height: 30,
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: `${segment.color}1f`,
                      color: segment.color,
                      flexShrink: 0,
                    }}
                  >
                    <Icon sx={{ fontSize: 16 }} />
                  </Box>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography variant="body2" noWrap title={segment.name}>
                      {segment.name}
                    </Typography>

                    <Box
                      sx={{
                        mt: 0.4,
                        height: 3,
                        borderRadius: 999,
                        width: `${Math.max(6, segment.share)}%`,
                        maxWidth: "100%",
                        bgcolor: segment.color,
                        opacity: 0.6,
                      }}
                    />
                  </Box>

                  <Typography variant="caption" color="text.disabled" sx={{ width: 32, textAlign: "right", flexShrink: 0 }}>
                    {segment.share.toFixed(0)}%
                  </Typography>

                  <Typography variant="body2" sx={{ width: 80, textAlign: "right", fontWeight: 700, flexShrink: 0 }}>
                    {formatMoney(segment.total)}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default CategoryBreakdownChart;
