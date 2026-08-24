import { useState } from "react";

import { Box, Button, Dialog, DialogContent, DialogTitle, IconButton, TextField, Typography, useTheme } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";

import { colorForCategory } from "../../theme";
import { iconForCategory } from "../../utils/categoryIcons";
import { formatMoney } from "../../utils/money";

// Category management moved here (out of the desktop-only sidebar list) so
// it stays reachable from the mobile bottom-nav layout too.
const CategoriesDialog = ({ open, onClose, categories, categoryTotals, onAddCategory, onDeleteCategory }) => {
  const mode = useTheme().palette.mode;
  const [name, setName] = useState("");

  const sorted = [...categories].sort((a, b) => (categoryTotals[b.id] || 0) - (categoryTotals[a.id] || 0));

  const handleAdd = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      return;
    }

    await onAddCategory(name.trim());
    setName("");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        Categories
        <IconButton onClick={onClose} size="small" aria-label="Close">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        <Box component="form" onSubmit={handleAdd} sx={{ display: "flex", gap: 1, mb: 2 }}>
          <TextField
            size="small"
            fullWidth
            placeholder="New category"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />

          <Button type="submit" variant="contained" color="secondary" startIcon={<AddIcon />}>
            Add
          </Button>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
          {sorted.map((category) => {
            const Icon = iconForCategory(category.name);
            const color = colorForCategory(category.id, mode);

            return (
              <Box key={category.id} sx={{ display: "flex", alignItems: "center", gap: 1.25, py: 0.75 }}>
                <Box
                  sx={{
                    width: 28,
                    height: 28,
                    borderRadius: "9px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    bgcolor: `${color}1f`,
                    color,
                    flexShrink: 0,
                  }}
                >
                  <Icon sx={{ fontSize: 15 }} />
                </Box>

                <Typography variant="body2" sx={{ flex: 1 }} noWrap>
                  {category.name}
                </Typography>

                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700 }}>
                  {formatMoney(categoryTotals[category.id] || 0)}
                </Typography>

                <IconButton size="small" onClick={() => onDeleteCategory(category.id)} aria-label={`Delete ${category.name}`}>
                  <DeleteOutlineIcon fontSize="small" />
                </IconButton>
              </Box>
            );
          })}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default CategoriesDialog;
