import { Box, Paper, ThemeProvider, Typography } from "@mui/material";
import SavingsIcon from "@mui/icons-material/Savings";

import { getTheme } from "../../theme";

const BrandMark = () => (
  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, mb: 3 }}>
    <Box
      sx={{
        width: 34,
        height: 34,
        borderRadius: "50%",
        bgcolor: "secondary.main",
        color: "secondary.contrastText",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <SavingsIcon sx={{ fontSize: 19 }} />
    </Box>
    <Typography sx={{ fontWeight: 800, fontSize: 20 }}>spendly</Typography>
  </Box>
);

// Auth pages always render in the dark/lime theme (matching the public
// Landing page) regardless of the signed-out visitor's stored preference —
// there's no in-app toggle to honor before they're signed in.
const AuthLayout = ({ eyebrow, title, subtitle, children, footer }) => (
  <ThemeProvider theme={getTheme("dark")}>
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 420,
          border: 1,
          borderColor: "divider",
          borderRadius: 5,
          p: { xs: 3, sm: 4.5 },
        }}
      >
        <BrandMark />

        <Box sx={{ textAlign: "center", mb: 3.5 }}>
          {eyebrow && (
            <Typography
              variant="overline"
              sx={{ color: "secondary.main", fontWeight: 700, letterSpacing: 1, display: "block" }}
            >
              {eyebrow}
            </Typography>
          )}

          <Typography variant="h5" sx={{ fontWeight: 800 }}>
            {title}
          </Typography>

          {subtitle && (
            <Typography color="text.secondary" sx={{ mt: 0.5 }}>
              {subtitle}
            </Typography>
          )}
        </Box>

        {children}

        {footer && <Box sx={{ mt: 3, textAlign: "center" }}>{footer}</Box>}
      </Paper>
    </Box>
  </ThemeProvider>
);

export default AuthLayout;
