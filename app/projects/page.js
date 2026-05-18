// Projects Index — SSG (Static Site Generation)
// Static page listing project categories. No data fetching = fully static.

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { LinkCardAction } from "../components/LinkComponents";

import dbConnect from "@/lib/db";
import Project from "@/models/Project";

async function getProjectCounts() {
  try {
    await dbConnect();
    const reactCount = await Project.countDocuments({ category: "react" });
    const angularCount = await Project.countDocuments({ category: "angular" });
    return { reactCount, angularCount };
  } catch (err) {
    console.error("Failed to fetch project counts from MongoDB:", err);
    return { reactCount: 5, angularCount: 5 }; // Resilient fallback
  }
}

export default async function ProjectsPage() {
  const { reactCount, angularCount } = await getProjectCounts();

  const categories = [
    {
      title: "React Projects",
      description:
        "Modern, performant applications built with React and its ecosystem. These projects demonstrate SSR rendering.",
      href: "/projects/react",
      color: "#61dafb",
      count: reactCount,
      strategy: "SSR",
      tags: ["React", "Redux", "Hooks", "Next.js"],
    },
    {
      title: "Angular Projects",
      description:
        "Enterprise-grade applications built with Angular framework. These projects demonstrate ISR rendering.",
      href: "/projects/angular",
      color: "#dd0031",
      count: angularCount,
      strategy: "ISR",
      tags: ["Angular", "RxJS", "NgRx", "TypeScript"],
    },
  ];
  return (
    <Container maxWidth="md">
      {/* Strategy Badge */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2, mt: 2 }}>
        <span className="strategy-badge strategy-ssr">🌐 SSR — Server-Side Rendered</span>
      </Box>

      <Box sx={{ textAlign: "center", mb: 6, mt: 2 }} className="animate-in">
        <Typography
          variant="h3"
          className="text-gradient"
          sx={{ mb: 2, fontSize: { xs: "2rem", md: "2.5rem" } }}
        >
          Featured Projects
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: "auto" }}>
          Explore my work organized by technology. Each category demonstrates a
          different Next.js rendering strategy.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {categories.map((cat, index) => (
          <Grid size={{ xs: 12, md: 6 }} key={cat.title}>
            <Card
              sx={{
                height: "100%",
                "&:hover": {
                  borderColor: cat.color,
                  "& .category-arrow": {
                    transform: "translateX(4px)",
                  },
                },
              }}
            >
              <LinkCardAction
                href={cat.href}
                sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column", alignItems: "flex-start" }}
              >
                <CardContent sx={{ p: 0, width: "100%" }}>
                  {/* Strategy indicator */}
                  <Chip
                    label={cat.strategy}
                    size="small"
                    sx={{
                      mb: 2,
                      bgcolor: `${cat.color}22`,
                      color: cat.color,
                      fontWeight: 600,
                      fontSize: "0.7rem",
                    }}
                  />

                  <Typography variant="h5" sx={{ mb: 1.5, color: cat.color }}>
                    {cat.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {cat.description}
                  </Typography>

                  {/* Tags */}
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5, mb: 2 }}>
                    {cat.tags.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        variant="outlined"
                        sx={{ fontSize: "0.7rem", height: 24, borderColor: "rgba(255,255,255,0.1)" }}
                      />
                    ))}
                  </Box>

                  {/* Footer */}
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: "auto",
                    }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      {cat.count} projects
                    </Typography>
                    <ArrowForwardIcon
                      className="category-arrow"
                      sx={{
                        color: cat.color,
                        fontSize: 20,
                        transition: "transform 0.3s ease",
                      }}
                    />
                  </Box>
                </CardContent>
              </LinkCardAction>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
