// Angular Projects — ISR (Incremental Static Regeneration)
// Revalidates every 30 seconds. Fetches from JSONPlaceholder with ISR caching.

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import CachedIcon from "@mui/icons-material/Cached";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { LinkButton, LinkCardAction } from "../../components/LinkComponents";

// ISR: revalidate every 30 seconds
export const revalidate = 30;

import dbConnect from "@/lib/db";
import Project from "@/models/Project";

async function getAngularProjects() {
  try {
    await dbConnect();
    let projects = await Project.find({ category: "angular" }).sort({ id: 1 });
    if (projects.length === 0) {
      return [
        { id: 11, title: "Enterprise Inventory Manager (Mock)", body: "Inventory system (Database not seeded yet)", category: "angular", tags: ["Angular"], strategy: "ISR", color: "#dd0031", userId: 1 },
      ];
    }
    return JSON.parse(JSON.stringify(projects));
  } catch (err) {
    console.error("Angular projects database query error:", err);
    return [
      { id: 11, title: "Enterprise Inventory Manager (Mock)", body: "Inventory system (Database not seeded yet)", category: "angular", tags: ["Angular"], strategy: "ISR", color: "#dd0031", userId: 1 },
    ];
  }
}

export default async function AngularProjectsPage() {
  const projects = await getAngularProjects();

  return (
    <Container maxWidth="lg">
      {/* Strategy Badge */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2, mt: 2 }}>
        <span className="strategy-badge strategy-isr">🔄 ISR — Revalidates every 30s</span>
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
          sx={{ mb: 1, fontSize: { xs: "1.75rem", md: "2.5rem" }, color: "#dd0031" }}
        >
          Angular Projects
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 1 }}>
          Data cached and revalidated every 30 seconds via ISR.
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <CachedIcon sx={{ fontSize: 16, color: "text.secondary" }} />
          <Typography variant="caption" color="text.secondary">
            Last rendered: {new Date().toLocaleString()}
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
              <LinkCardAction
                href={`/projects/angular/${project.id}`}
                sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start" }}
              >
                <CardContent sx={{ p: 0, width: "100%" }}>
                  <Chip
                    label={`#${project.id}`}
                    size="small"
                    sx={{
                      mb: 2,
                      bgcolor: "rgba(221, 0, 49, 0.1)",
                      color: "#dd0031",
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
              </LinkCardAction>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Typography variant="caption" color="text.secondary">
          {projects.length} projects fetched via ISR from MongoDB Atlas & Next API
        </Typography>
      </Box>
    </Container>
  );
}
