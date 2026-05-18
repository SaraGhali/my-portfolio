"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import CodeIcon from "@mui/icons-material/Code";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // UX states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to log in");
      }

      setSuccess(true);
      
      // Delay redirect slightly to show success message and refresh
      setTimeout(() => {
        // Force complete page reload to update Navbar state instantly
        window.location.href = "/";
      }, 1000);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs" sx={{ py: 10 }}>
      <Paper
        elevation={0}
        className="animate-in"
        sx={{
          p: 4,
          background: "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          borderRadius: 4,
          textAlign: "center",
          boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        }}
      >
        {/* Logo Icon */}
        <Box sx={{ display: "inline-flex", p: 1.5, borderRadius: "50%", bgcolor: "rgba(0, 255, 136, 0.1)", mb: 2 }}>
          <CodeIcon sx={{ color: "primary.main", fontSize: 32 }} />
        </Box>

        <Typography variant="h4" className="text-gradient" sx={{ fontWeight: 700, mb: 1 }}>
          Welcome Back
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Log in to write reviews and explore custom content.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3, bgcolor: "rgba(239, 83, 80, 0.1)", color: "#ef5350" }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 3, bgcolor: "rgba(0, 255, 136, 0.1)", color: "primary.main" }}>
            Login successful! Redirecting...
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoComplete="email"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            sx={{
              mb: 2,
              "& .MuiOutlinedInput-root": {
                "&:hover fieldset": { borderColor: "primary.main" },
              },
            }}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
            sx={{
              mb: 3,
              "& .MuiOutlinedInput-root": {
                "&:hover fieldset": { borderColor: "primary.main" },
              },
            }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            size="large"
            disabled={loading || success}
            sx={{
              py: 1.5,
              fontWeight: 700,
              textTransform: "none",
              mb: 3,
            }}
          >
            {loading ? <CircularProgress size={24} sx={{ color: "black" }} /> : "Log In"}
          </Button>

          <Typography variant="body2" color="text.secondary">
            Don&apos;t have an account?{" "}
            <Box
              component={Link}
              href="/register"
              sx={{
                color: "primary.main",
                textDecoration: "none",
                fontWeight: 600,
                "&:hover": { textDecoration: "underline" },
              }}
            >
              Sign Up
            </Box>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
