// React Projects — SSR (Server-Side Rendering)
// Fetches fresh data from JSONPlaceholder on each request.

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { LinkButton } from "../../components/LinkComponents";



import dbConnect from "@/lib/db";
import Project from "@/models/Project";

async function getReactProjects() {
  try {
    await dbConnect();
    let projects = await Project.find({ category: "react" }).sort({ id: 1 });
    if (projects.length === 0) {
      return [
        { id: 1, title: "E-Commerce Dashboard (Mock)", body: "Dashboard build (Database not seeded yet)", category: "react", tags: ["React"], strategy: "SSR", color: "#61dafb", userId: 1 },
      ];
    }
    return JSON.parse(JSON.stringify(projects));
  } catch (err) {
    console.error("React projects database query error:", err);
    return [
      { id: 1, title: "E-Commerce Dashboard (Mock)", body: "Dashboard build (Database not seeded yet)", category: "react", tags: ["React"], strategy: "SSR", color: "#61dafb", userId: 1 },
    ];
  }
}

export default async function ReactProjectsPage() {
  const projects = await getReactProjects();

  return (
    <Container maxWidth="lg">
      {/* Strategy Badge */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2, mt: 2 }}>
        <span className="strategy-badge strategy-ssr">🌐 SSR — Server-Side Rendered</span>
      </Box>

      {/* Header */}
      <Box sx={{ mb: 5, mt: 2 }} className="animate-in">
        <LinkButton
          href="/projects"
          startIcon={<ArrowBackIcon />}
          sx={{ color: "text.secondary", mb: 3 }}
        >
          Back to Projects
        </LinkButton>

        <Typography
          variant="h3"
          sx={{ mb: 1, fontSize: { xs: "1.75rem", md: "2.5rem" }, color: "#61dafb" }}
        >
          React Projects
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
          Fresh data fetched on every request via SSR. No caching.
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <AccessTimeIcon sx={{ fontSize: 16, color: "text.secondary" }} />
          <Typography variant="caption" color="text.secondary">
            Rendered at: {new Date().toLocaleString()}
          </Typography>
        </Box>
      </Box>

      {/* Project Grid */}
      <Grid container spacing={3}>
        {projects.map((project, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
            <Card
              sx={{
                height: "100%",
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Chip
                  label={`#${project.id}`}
                  size="small"
                  sx={{
                    mb: 2,
                    bgcolor: "rgba(97, 218, 251, 0.1)",
                    color: "#61dafb",
                    fontWeight: 700,
                  }}
                />

                <Typography
                  variant="h6"
                  sx={{
                    mb: 1.5,
                    fontSize: "1rem",
                    textTransform: "capitalize",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {project.title}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {project.body}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Typography variant="caption" color="text.secondary">
          {projects.length} projects fetched via SSR from MongoDB Atlas & Next API
        </Typography>
      </Box>
    </Container>
  );
}
