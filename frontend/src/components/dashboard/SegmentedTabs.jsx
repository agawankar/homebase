import { Box, ButtonBase } from "@mui/material";

const SegmentedTabs = ({ options, value, onChange, sx }) => (
  <Box
    sx={{
      display: "inline-flex",
      p: 0.5,
      borderRadius: 999,
      bgcolor: "action.hover",
      gap: 0.5,
      maxWidth: "100%",
      overflowX: "auto",
      ...sx,
    }}
  >
    {options.map((option) => {
      const active = option.value === value;

      return (
        <ButtonBase
          key={option.value}
          onClick={() => onChange(option.value)}
          sx={{
            px: 2,
            py: 0.75,
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 700,
            color: active ? "primary.contrastText" : "text.secondary",
            bgcolor: active ? "primary.main" : "transparent",
            transition: "background-color 0.15s, color 0.15s",
            whiteSpace: "nowrap",
          }}
        >
          {option.label}
        </ButtonBase>
      );
    })}
  </Box>
);

export default SegmentedTabs;
