import { Link as RouterLink } from "react-router-dom";

import { Box, Button, Container, Link, Stack, Typography } from "@mui/material";
import SavingsIcon from "@mui/icons-material/Savings";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { accentColor } from "../../theme";
import { useAuth } from "../../context/AuthContext";

const CtaFooter = () => {
  const { user } = useAuth();

  return (
    <Box sx={{ bgcolor: "#0d0d0d" }}>
      <Container maxWidth="md" sx={{ textAlign: "center", py: { xs: 8, md: 10 } }}>
        <Typography variant="h3" sx={{ color: "#fff", fontWeight: 800, fontSize: { xs: 28, md: 38 } }}>
          A clearer month,{" "}
          <Box component="span" sx={{ color: accentColor }}>
            simplified
          </Box>
        </Typography>

        <Typography sx={{ color: "rgba(255,255,255,0.6)", mt: 1.5 }}>
          Free forever. No bank access. Two minutes to your first entry.
        </Typography>

        <Button
          component={RouterLink}
          to={user ? "/dashboard" : "/register"}
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          sx={{ mt: 3, bgcolor: "#fff", color: "#101012", px: 3.5, "&:hover": { bgcolor: "#e8e8e8" } }}
        >
          {user ? "Go to dashboard" : "Get started free"}
        </Button>
      </Container>

      <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <Container maxWidth="lg" sx={{ py: 5 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "center" }}
            gap={2}
          >
            <Stack direction="row" alignItems="center" gap={1}>
              <Box
                sx={{
                  width: 26,
                  height: 26,
                  borderRadius: "50%",
                  bgcolor: accentColor,
                  color: "#101012",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <SavingsIcon sx={{ fontSize: 15 }} />
              </Box>
              <Typography sx={{ color: "#fff", fontWeight: 700 }}>spendly</Typography>
            </Stack>

            <Stack direction="row" gap={3}>
              <Link component={RouterLink} to="/login" underline="none" sx={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>
                Login
              </Link>
              <Link component={RouterLink} to="/register" underline="none" sx={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>
                Register
              </Link>
              <Link href="#faq" underline="none" sx={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>
                FAQ
              </Link>
            </Stack>

            <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: 13 }}>
              © {new Date().getFullYear()} spendly. All rights reserved.
            </Typography>
          </Stack>
        </Container>
      </Box>
    </Box>
  );
};

export default CtaFooter;
