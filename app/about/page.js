// About Page — ISR (Incremental Static Regeneration)
// Revalidates every 60 seconds. Demonstrates ISR with data fetching.

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import Grid from "@mui/material/Grid";
import Avatar from "@mui/material/Avatar";
import Divider from "@mui/material/Divider";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";

// SSG : Static Site Generation 

import dbConnect from "@/lib/db";
import User from "@/models/User";

async function getUserProfile() {
  try {
    await dbConnect();
    let developer = await User.findOne({ role: "admin" });
    if (!developer) {
      return {
        name: "Leanne Graham",
        email: "Sincere@april.biz",
        website: "hildegard.org",
        address: { city: "Gwenborough" },
        company: { name: "Romaguera-Crona" },
      };
    }
    return {
      name: developer.name,
      email: developer.email,
      website: developer.website,
      address: { city: developer.city },
      company: { name: developer.companyName },
    };
  } catch (err) {
    console.error("About database query error:", err);
    return {
      name: "Leanne Graham",
      email: "Sincere@april.biz",
      website: "hildegard.org",
      address: { city: "Gwenborough" },
      company: { name: "Romaguera-Crona" },
    };
  }
}

const skills = [
  "JavaScript", "TypeScript", "React", "Angular", "Next.js",
  "Node.js", "Express", "MongoDB", "PostgreSQL", "MUI",
  "Tailwind CSS", "Docker", "Git", "Figma",
];

const experiences = [
  { role: "Senior Frontend Developer", company: "Tech Corp", period: "2022 – Present" },
  { role: "Full Stack Developer", company: "StartupXYZ", period: "2020 – 2022" },
  { role: "Junior Developer", company: "WebAgency", period: "2018 – 2020" },
];

export default async function AboutPage() {
  const user = await getUserProfile();

  return (
    <Container maxWidth="md">
      {/* Strategy Badge */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2, mt: 2 }}>
        <span className="strategy-badge strategy-isr">🔄 ISR — Revalidates every 60s</span>
      </Box>

      {/* Profile Header */}
      <Box
        className="animate-in"
        sx={{ textAlign: "center", mb: 6, mt: 2 }}
      >
        <Avatar
          sx={{
            width: 100,
            height: 100,
            mx: "auto",
            mb: 3,
            bgcolor: "primary.main",
            fontSize: "2.5rem",
          }}
        >
          <PersonIcon sx={{ fontSize: 50 }} />
        </Avatar>
        <Typography variant="h3" className="text-gradient" sx={{ mb: 1 }}>
          {user.name}
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
          Creative Developer & Designer
        </Typography>
        <Typography variant="body2" color="text.secondary">
          📧 {user.email} · 🌐 {user.website}
        </Typography>
      </Box>

      {/* About Text */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 5,
          background: "rgba(255,255,255,0.03)",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
        }}
        className="animate-up"
      >
        <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
          I am a passionate web developer with experience in building modern web
          applications using Next.js, React, and Node.js. I love creating
          beautiful, performant user interfaces and solving complex problems
          with elegant code. Currently based in {user.address?.city},{" "}
          working at {user.company?.name}.
        </Typography>
      </Paper>

      {/* Skills */}
      <Box sx={{ mb: 5 }} className="animate-up">
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
          <SchoolIcon sx={{ color: "primary.main" }} />
          <Typography variant="h5">Skills & Technologies</Typography>
        </Box>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {skills.map((skill) => (
            <Chip
              key={skill}
              label={skill}
              variant="outlined"
              sx={{
                borderColor: "rgba(255,255,255,0.15)",
                transition: "all 0.3s ease",
                "&:hover": {
                  borderColor: "primary.main",
                  color: "primary.main",
                  background: "rgba(0,255,136,0.05)",
                },
              }}
            />
          ))}
        </Box>
      </Box>

      <Divider sx={{ mb: 5, borderColor: "divider" }} />

      {/* Experience */}
      <Box className="animate-up">
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}>
          <WorkIcon sx={{ color: "primary.main" }} />
          <Typography variant="h5">Experience</Typography>
        </Box>
        <Grid container spacing={3}>
          {experiences.map((exp, i) => (
            <Grid size={{ xs: 12, md: 4 }} key={i}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 3,
                  height: "100%",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    borderColor: "primary.main",
                    transform: "translateY(-4px)",
                  },
                }}
              >
                <Typography variant="h6" sx={{ mb: 0.5, fontSize: "1rem" }}>
                  {exp.role}
                </Typography>
                <Typography variant="body2" color="primary.main" sx={{ mb: 0.5 }}>
                  {exp.company}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {exp.period}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ISR Indicator */}
      <Box sx={{ mt: 6, textAlign: "center" }}>
        <Typography variant="caption" color="text.secondary">
          Data fetched from MongoDB Atlas & Next API · Last rendered: {new Date().toLocaleString()}
        </Typography>
      </Box>
    </Container>
  );
}