import { Link as RouterLink } from "react-router-dom";

import { Box, Button, Container, Stack, Typography } from "@mui/material";

import { useAuth } from "../hooks/useAuth";

const APPS = [
  { name: "Spendly", to: "/dashboard" },
  { name: "Todo", to: "/todos" },
];

// Simple home page: signed-out visitors get login/register links, signed-in
// visitors get plain links into each app plus a logout link.
const Landing = () => {
  const { user, logout } = useAuth();

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", display: "flex", alignItems: "center" }}>
      <Container maxWidth="sm" sx={{ textAlign: "center", py: 8 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
          Homebase
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 4 }}>
          Your household's expense tracker and todo list, in one place.
        </Typography>

        {user ? (
          <>
            <Typography sx={{ mb: 2 }}>Welcome back, {user.name}. Choose an app:</Typography>

            <Stack spacing={2} sx={{ mb: 3 }}>
              {APPS.map((app) => (
                <Button key={app.name} component={RouterLink} to={app.to} variant="outlined" size="large">
                  {app.name}
                </Button>
              ))}
            </Stack>

            <Button onClick={logout} color="inherit">
              Log out
            </Button>
          </>
        ) : (
          <Stack direction="row" spacing={2} justifyContent="center">
            <Button component={RouterLink} to="/login" variant="outlined" size="large">
              Login
            </Button>

            <Button component={RouterLink} to="/register" variant="contained" size="large">
              Register
            </Button>
          </Stack>
        )}
      </Container>
    </Box>
  );
};

export default Landing;
