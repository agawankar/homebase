import { Accordion, AccordionDetails, AccordionSummary, Box, Container, Typography } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const FAQS = [
  {
    q: "Is spendly free to use?",
    a: "Yes. spendly is free, with no subscription tiers or paywalled features.",
  },
  {
    q: "Can I add my own categories?",
    a: "Yes — alongside the 11 built-in presets (Groceries, Travel, EMI, and more) you can add as many custom categories as you like.",
  },
  {
    q: "Do I need to link a bank account?",
    a: "No. spendly never asks for bank credentials or SMS access — you add income and expenses yourself.",
  },
  {
    q: "Can I see trends across months?",
    a: "Yes. Every month you've tracked stays available, and the dashboard compares your current month against the previous one automatically.",
  },
  {
    q: "Does spendly support dark mode?",
    a: "Yes — toggle between light and dark themes anytime from the sidebar.",
  },
];

const ACCENT_ON_LIGHT = "#7bab00";

const FaqSection = () => (
  <Box id="faq" sx={{ bgcolor: "#fff", py: { xs: 8, md: 12 } }}>
    <Container maxWidth="sm">
      <Box sx={{ textAlign: "center", mb: 5 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, fontSize: { xs: 26, md: 32 } }}>
          Have questions?
        </Typography>
        <Typography sx={{ color: ACCENT_ON_LIGHT, fontWeight: 700, fontSize: { xs: 26, md: 32 } }}>
          spendly has answers
        </Typography>
      </Box>

      {FAQS.map((faq) => (
        <Accordion
          key={faq.q}
          elevation={0}
          sx={{
            border: 1,
            borderColor: "divider",
            borderRadius: "16px !important",
            mb: 1.5,
            "&:before": { display: "none" },
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ fontWeight: 600 }}>{faq.q}</Typography>
          </AccordionSummary>

          <AccordionDetails>
            <Typography color="text.secondary">{faq.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Container>
  </Box>
);

export default FaqSection;
