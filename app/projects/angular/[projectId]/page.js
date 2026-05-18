// Project Detail — SSR (Server-Side Rendering)
// Server Component that receives params as a prop. No "use client" needed.
// Fetches project data on the server for each request.

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ReviewsIcon from "@mui/icons-material/RateReview";
import PersonIcon from "@mui/icons-material/Person";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { LinkButton } from "../../../components/LinkComponents";



import dbConnect from "@/lib/db";
import Project from "@/models/Project";
import User from "@/models/User";

async function getProject(id) {
  try {
    await dbConnect();
    const numericId = Number(id);
    let project = await Project.findOne({ id: numericId });
    if (!project) {
      if (numericId === 11) {
        return {
          id: 11,
          title: "Enterprise Inventory Manager (Mock)",
          body: "Inventory system (Database not seeded yet)",
          category: "angular",
          tags: ["Angular"],
          strategy: "ISR",
          color: "#dd0031",
          userId: 1,
        };
      }
      return null;
    }
    return JSON.parse(JSON.stringify(project));
  } catch (err) {
    console.error("Project database query error:", err);
    return null;
  }
}

async function getUser(userId) {
  try {
    await dbConnect();
    let developer = await User.findOne({ role: "admin" });
    if (!developer) {
      return {
        name: "Leanne Graham",
        email: "Sincere@april.biz",
        website: "hildegard.org",
      };
    }
    return {
      name: developer.name,
      email: developer.email,
      website: developer.website,
    };
  } catch (err) {
    console.error("User database query error:", err);
    return {
      name: "Leanne Graham",
      email: "Sincere@april.biz",
      website: "hildegard.org",
    };
  }
}

export default async function ProjectDetailPage({ params }) {
  const { projectId } = await params;
  const project = await getProject(projectId);

  if (!project) {
    return (
      <Container maxWidth="md" sx={{ textAlign: "center", py: 10 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Project Not Found
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          The project with ID &quot;{projectId}&quot; does not exist.
        </Typography>
        <LinkButton
          href="/projects/angular"
          variant="contained"
          startIcon={<ArrowBackIcon />}
        >
          Back to Angular Projects
        </LinkButton>
      </Container>
    );
  }

  const author = await getUser(project.userId);

  return (
    <Container maxWidth="md">
      {/* Strategy Badge */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2, mt: 2 }}>
        <span className="strategy-badge strategy-ssr">🌐 SSR — Server-Side Rendered</span>
      </Box>

      {/* Back Button */}
      <LinkButton
        href="/projects/angular"
        startIcon={<ArrowBackIcon />}
        sx={{ color: "text.secondary", mb: 3 }}
      >
        Back to Angular Projects
      </LinkButton>

      {/* Project Header */}
      <Paper
        elevation={0}
        className="animate-in"
        sx={{
          p: { xs: 3, md: 5 },
          mb: 4,
          background: "rgba(255,255,255,0.03)",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
        }}
      >
        <Chip
          label={`Project #${project.id}`}
          sx={{
            mb: 3,
            bgcolor: "rgba(221, 0, 49, 0.1)",
            color: "#dd0031",
            fontWeight: 700,
          }}
        />

        <Typography
          variant="h3"
          sx={{
            mb: 3,
            textTransform: "capitalize",
            fontSize: { xs: "1.5rem", md: "2.25rem" },
          }}
        >
          {project.title}
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ lineHeight: 1.8, mb: 3 }}
        >
          {project.body}
        </Typography>

        <Divider sx={{ my: 3, borderColor: "divider" }} />

        {/* Meta Info */}
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <PersonIcon sx={{ color: "primary.main", fontSize: 20 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Author
                </Typography>
                <Typography variant="body2">{author.name}</Typography>
              </Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CalendarTodayIcon sx={{ color: "primary.main", fontSize: 20 }} />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Rendered at
                </Typography>
                <Typography variant="body2">
                  {new Date().toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Actions */}
      <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
        <LinkButton
          href={`/projects/angular/${projectId}/reviews`}
          variant="contained"
          color="primary"
          startIcon={<ReviewsIcon />}
        >
          View Reviews (CSR)
        </LinkButton>
        <LinkButton
          href="/projects/angular"
          variant="outlined"
        >
          All Angular Projects
        </LinkButton>
      </Box>

      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Typography variant="caption" color="text.secondary">
          Data fetched via SSR from MongoDB Atlas & Next API · Project #{project.id}
        </Typography>
      </Box>
    </Container>
  );
}