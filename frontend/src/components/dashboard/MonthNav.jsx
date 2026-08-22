import { Box, IconButton, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import { monthLabel, shiftMonth } from "../../utils/money";

const MonthNav = ({ month, onChange }) => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
      <IconButton onClick={() => onChange(shiftMonth(month, -1))} aria-label="Previous month">
        <ChevronLeftIcon />
      </IconButton>

      <Typography variant="h6" sx={{ fontWeight: 700, minWidth: 160, textAlign: "center" }}>
        {monthLabel(month)}
      </Typography>

      <IconButton onClick={() => onChange(shiftMonth(month, 1))} aria-label="Next month">
        <ChevronRightIcon />
      </IconButton>
    </Box>
  );
};

export default MonthNav;
