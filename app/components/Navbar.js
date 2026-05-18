"use client";

import { useState, useEffect } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Link from "next/link";
import CodeIcon from "@mui/icons-material/Code";
import Avatar from "@mui/material/Avatar";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from "@mui/icons-material/Login";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
];

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch session on mount
  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (data.authenticated) {
          setUser(data.user);
        }
      } catch (err) {
        console.error("Failed to check auth session: ", err);
      } finally {
        setLoading(false);
      }
    }
    checkSession();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      // Redirect home and force complete reload to reset all client cache
      window.location.href = "/";
    } catch (err) {
      console.error("Logout failed: ", err);
    }
  };

  // Helper for generating avatar color
  const getAvatarColor = (name) => {
    const colors = ["#00ff88", "#7c4dff", "#ff6b6b", "#61dafb", "#ffab00", "#dd0031"];
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        background: "rgba(5, 5, 5, 0.8)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          {/* Logo */}
          <Box
            component={Link}
            href="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
            }}
          >
            <CodeIcon sx={{ color: "primary.main", fontSize: 28 }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                color: "primary.main",
                fontSize: "1.25rem",
              }}
            >
              Portfolio.
            </Typography>
          </Box>

          {/* Links and User Session Control */}
          <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 1, md: 2 } }}>
            {/* Standard Nav Links */}
            <Box sx={{ display: "flex", gap: 0.5 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.href}
                  component={Link}
                  href={link.href}
                  sx={{
                    color: "text.secondary",
                    fontSize: "0.9rem",
                    "&:hover": {
                      color: "primary.main",
                      background: "rgba(0,255,136,0.05)",
                    },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>

            {/* Auth Session Section */}
            {!loading && (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, borderLeft: "1px solid rgba(255,255,255,0.1)", pl: 1.5 }}>
                {user ? (
                  <>
                    <Box sx={{ display: { xs: "none", sm: "block" } }}>
                      <Typography variant="caption" color="text.secondary" display="block">
                        Signed in as
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {user.name}
                      </Typography>
                    </Box>
                    
                    <Avatar
                      sx={{
                        width: 32,
                        height: 32,
                        fontSize: "0.85rem",
                        fontWeight: 700,
                        bgcolor: getAvatarColor(user.name),
                        color: "#050505",
                      }}
                    >
                      {user.name[0].toUpperCase()}
                    </Avatar>

                    <Button
                      onClick={handleLogout}
                      variant="outlined"
                      color="error"
                      size="small"
                      startIcon={<LogoutIcon sx={{ fontSize: 16 }} />}
                      sx={{
                        borderColor: "rgba(221, 0, 49, 0.3)",
                        color: "#dd0031",
                        fontSize: "0.8rem",
                        textTransform: "none",
                        "&:hover": {
                          borderColor: "#dd0031",
                          background: "rgba(221, 0, 49, 0.05)",
                        },
                      }}
                    >
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      component={Link}
                      href="/login"
                      variant="outlined"
                      size="small"
                      startIcon={<LoginIcon sx={{ fontSize: 16 }} />}
                      sx={{
                        fontSize: "0.8rem",
                        textTransform: "none",
                        borderColor: "rgba(255,255,255,0.15)",
                        color: "text.primary",
                        "&:hover": {
                          borderColor: "primary.main",
                          color: "primary.main",
                          background: "rgba(0,255,136,0.05)",
                        },
                      }}
                    >
                      Login
                    </Button>
                    <Button
                      component={Link}
                      href="/register"
                      variant="contained"
                      color="primary"
                      size="small"
                      sx={{
                        fontSize: "0.8rem",
                        textTransform: "none",
                        fontWeight: 600,
                        display: { xs: "none", sm: "inline-flex" },
                      }}
                    >
                      Sign Up
                    </Button>
                  </>
                )}
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
