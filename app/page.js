// Home Page — SSG (Static Site Generation)
// This is a Server Component by default. No data fetching = fully static at build time.

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import BoltIcon from "@mui/icons-material/Bolt";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { LinkButton } from "./components/LinkComponents";

const highlights = [
  {
    icon: <RocketLaunchIcon sx={{ fontSize: 40, color: "primary.main" }} />,
    title: "High Performance",
    desc: "Optimized applications built with modern frameworks and best practices.",
  },
  {
    icon: <BoltIcon sx={{ fontSize: 40, color: "#7c4dff" }} />,
    title: "Lightning Fast",
    desc: "Server-side rendering and static generation for instant page loads.",
  },
  {
    icon: <AutoAwesomeIcon sx={{ fontSize: 40, color: "#ffab00" }} />,
    title: "Pixel Perfect",
    desc: "Stunning UI designs crafted with Material Design principles.",
  },
];

export default function Home() {

  return (
    <Container maxWidth="lg">
      {/* Strategy Badge */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2, mt: 2 }}>
        <span className="strategy-badge strategy-ssg">⚡ SSG — Static Site Generation</span>
      </Box>

      {/* Hero Section */}
      <Box
        className="animate-in"
        sx={{
          textAlign: "center",
          maxWidth: 800,
          mx: "auto",
          mb: 10,
          mt: 4,
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            color: "primary.main",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            fontWeight: 600,
            fontSize: "0.9rem",
            mb: 2,
          }}
        >
          Creative Developer & Designer
        </Typography>

        <Typography
          variant="h1"
          className="text-gradient"
          sx={{
            fontSize: { xs: "2.5rem", md: "4.5rem" },
            mb: 3,
          }}
        >
          Building Digital Experiences That Matter.
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontSize: "1.125rem", mb: 4, maxWidth: 600, mx: "auto" }}
        >
          I specialize in crafting high-performance, aesthetically pleasing web
          applications using modern technologies like Next.js, React, and
          Node.js.
        </Typography>

        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
          <LinkButton
            href="/projects"
            variant="contained"
            color="primary"
            size="large"
            endIcon={<ArrowForwardIcon />}
          >
            View Projects
          </LinkButton>
          <LinkButton
            href="/about"
            variant="outlined"
            size="large"
          >
            About Me
          </LinkButton>
        </Box>
      </Box>

      {/* Highlights Section */}
      <Box sx={{ mb: 8 }}>
        <Typography
          variant="h3"
          sx={{ textAlign: "center", mb: 5, fontSize: { xs: "1.75rem", md: "2rem" } }}
        >
          What I Do
        </Typography>

        <Grid container spacing={3}>
          {highlights.map((item, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={index}>
              <Card
                sx={{
                  p: 3,
                  textAlign: "center",
                  height: "100%",
                }}
              >
                <CardContent>
                  <Box sx={{ mb: 2 }}>{item.icon}</Box>
                  <Typography variant="h5" sx={{ mb: 1.5 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Tech Stack */}
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 2 }}>
          Tech Stack
        </Typography>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", justifyContent: "center" }}>
          {["Next.js", "React", "Angular", "Node.js", "MUI", "TypeScript"].map(
            (tech) => (
              <Chip
                key={tech}
                label={tech}
                variant="outlined"
                sx={{
                  borderColor: "rgba(255,255,255,0.15)",
                  "&:hover": { borderColor: "primary.main", color: "primary.main" },
                  transition: "all 0.3s ease",
                }}
              />
            )
          )}
        </Box>
      </Box>
    </Container>
  );
}
