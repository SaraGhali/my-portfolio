"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export default function AppFooter() {
  return (
    <Box
      component="footer"
      sx={{
        py: 5,
        px: 2,
        textAlign: "center",
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Portfolio. Built with Next.js & MUI.
      </Typography>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ mt: 1, display: "block", opacity: 0.5 }}
      >
        Demonstrating SSG · SSR · ISR · CSR rendering strategies
      </Typography>
    </Box>
  );
}
