import { Box, Container, Paper, Stack, Typography } from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import PieChartIcon from "@mui/icons-material/PieChart";
import InsightsIcon from "@mui/icons-material/Insights";

import { accentColor } from "../../theme";

const SERVICES = [
  {
    icon: ReceiptLongIcon,
    eyebrow: "Everyday tracking",
    title: "Expense tracking",
    description: "Log what you spend, day by day, and sort it into categories that actually mean something.",
    points: [
      "11 built-in categories, plus your own",
      "Add a note and date to every expense",
      "Filter and sort your history instantly",
    ],
  },
  {
    icon: PieChartIcon,
    eyebrow: "Where it goes",
    title: "Category breakdown",
    description: "See exactly which categories are eating your budget this month, ranked and visualized.",
    points: [
      "Donut chart of spend by category",
      "Biggest single expenses, surfaced automatically",
      "Percent share of every category, at a glance",
    ],
  },
  {
    icon: InsightsIcon,
    eyebrow: "Stay ahead",
    title: "Insights & trends",
    description: "Compare this month against last, track daily spend, and know your safe-to-spend balance.",
    points: [
      "Month-over-month income and expense trends",
      "Daily spend chart with a running average",
      "Automatic alerts when spending runs high",
    ],
  },
];

const ServiceSection = () => (
  <Box id="features" sx={{ bgcolor: "#141416", py: { xs: 8, md: 12 } }}>
    <Container maxWidth="lg">
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography variant="h3" sx={{ color: "#fff", fontWeight: 800, fontSize: { xs: 28, md: 36 } }}>
          3 things spendly does well,
          <br />
          <Box component="span" sx={{ color: accentColor }}>
            1 unified dashboard
          </Box>
        </Typography>
      </Box>

      <Stack gap={3}>
        {SERVICES.map((service) => {
          const Icon = service.icon;

          return (
            <Paper
              key={service.title}
              elevation={0}
              sx={{
                bgcolor: "#fff",
                borderRadius: 4,
                p: { xs: 3, md: 4 },
                display: "flex",
                alignItems: "flex-start",
                gap: 3,
                flexWrap: "wrap",
              }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 3,
                  bgcolor: "#141416",
                  color: accentColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon />
              </Box>

              <Box sx={{ flex: 1, minWidth: 240 }}>
                <Typography variant="overline" sx={{ color: "text.disabled", fontWeight: 700 }}>
                  {service.eyebrow}
                </Typography>

                <Typography variant="h5" sx={{ fontWeight: 800, mt: -0.5, mb: 1 }}>
                  {service.title}
                </Typography>

                <Typography color="text.secondary" sx={{ mb: 2 }}>
                  {service.description}
                </Typography>

                <Stack gap={1}>
                  {service.points.map((point) => (
                    <Stack key={point} direction="row" gap={1} alignItems="center">
                      <CheckCircleIcon sx={{ fontSize: 18, color: "success.main" }} />
                      <Typography variant="body2">{point}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Paper>
          );
        })}
      </Stack>
    </Container>
  </Box>
);

export default ServiceSection;
