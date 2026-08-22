import { Box, Container, Typography } from "@mui/material";

// A darker step of the brand lime — legible as text on a white surface,
// unlike the bright accentColor which is tuned for dark backgrounds
const ACCENT_ON_LIGHT = "#7bab00";

const AboutSection = () => (
  <Box id="about" sx={{ bgcolor: "#fff", py: { xs: 8, md: 12 } }}>
    <Container maxWidth="sm" sx={{ textAlign: "center" }}>
      <Typography variant="overline" color="text.disabled" sx={{ fontWeight: 700 }}>
        About spendly
      </Typography>

      <Typography variant="h3" sx={{ fontWeight: 800, fontSize: { xs: 28, md: 36 }, mt: 1 }}>
        Built for every{" "}
        <Box component="span" sx={{ color: ACCENT_ON_LIGHT }}>
          monthly budget
        </Box>
      </Typography>

      <Typography color="text.secondary" sx={{ mt: 3, lineHeight: 1.8 }}>
        Most spending trackers ask you to link a bank account or pay a subscription before they'll
        show you anything useful. spendly doesn't. Add your income and expenses yourself, in a
        few seconds each, and get a clear picture of where your money actually goes — by
        category, by day, and month over month.
      </Typography>

      <Typography sx={{ mt: 2, fontWeight: 700 }}>
        Simple to use. Free forever. No bank access required.
      </Typography>
    </Container>
  </Box>
);

export default AboutSection;
