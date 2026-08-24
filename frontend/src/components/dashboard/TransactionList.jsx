import { Box, Divider, Typography } from "@mui/material";

import TransactionRow from "./TransactionRow";
import { formatDayHeading } from "../../utils/dateRanges";

// Items must already be sorted newest-first and tagged with `kind`.
const TransactionList = ({ items, emptyLabel = "Nothing here yet." }) => {
  if (items.length === 0) {
    return (
      <Typography variant="body2" color="text.disabled" sx={{ py: 3, textAlign: "center" }}>
        {emptyLabel}
      </Typography>
    );
  }

  const groups = [];
  let lastKey = null;

  items.forEach((item) => {
    const key = item.date.slice(0, 10);

    if (key !== lastKey) {
      groups.push({ key, label: formatDayHeading(item.date), items: [] });
      lastKey = key;
    }

    groups[groups.length - 1].items.push(item);
  });

  return (
    <Box>
      {groups.map((group, groupIndex) => (
        <Box key={group.key}>
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ fontWeight: 700, display: "block", mt: groupIndex === 0 ? 0 : 2, mb: 0.5 }}
          >
            {group.label}
          </Typography>

          {group.items.map((item, itemIndex) => (
            <Box key={`${item.kind}-${item.id}`}>
              <TransactionRow item={item} />
              {itemIndex < group.items.length - 1 && <Divider sx={{ opacity: 0.5 }} />}
            </Box>
          ))}
        </Box>
      ))}
    </Box>
  );
};

export default TransactionList;
