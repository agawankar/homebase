import { Box, Typography, useTheme } from "@mui/material";

import { colorForCategory } from "../../theme";
import { iconForCategory } from "../../utils/categoryIcons";
import { formatMoney } from "../../utils/money";

// Expects items pre-sorted desc: [{ id, name, total }]
const TopCategoriesList = ({ items }) => {
  const mode = useTheme().palette.mode;

  if (items.length === 0) {
    return (
      <Typography variant="body2" color="text.disabled" sx={{ py: 2 }}>
        No spending yet.
      </Typography>
    );
  }

  const max = Math.max(...items.map((item) => item.total), 1);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
      {items.map((item) => {
        const Icon = iconForCategory(item.name);
        const color = colorForCategory(item.id, mode);
        const pct = (item.total / max) * 100;

        return (
          <Box key={item.id} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: `${color}1f`,
                color,
                flexShrink: 0,
              }}
            >
              <Icon sx={{ fontSize: 16 }} />
            </Box>

            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                {item.name}
              </Typography>

              <Box sx={{ mt: 0.5, height: 5, borderRadius: 999, bgcolor: "action.hover", overflow: "hidden" }}>
                <Box sx={{ width: `${pct}%`, height: "100%", bgcolor: color, borderRadius: 999 }} />
              </Box>
            </Box>

            <Typography variant="body2" sx={{ fontWeight: 700, flexShrink: 0 }}>
              {formatMoney(item.total)}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
};

export default TopCategoriesList;
