// Reviews Page — CSR (Client-Side Rendering)
// Fully client-side: uses useState, useEffect, and useParams.
// Fetches reviews on the client after mount. Interactive add-review form.

"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Avatar from "@mui/material/Avatar";
import Rating from "@mui/material/Rating";
import Divider from "@mui/material/Divider";
import CircularProgress from "@mui/material/CircularProgress";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Alert from "@mui/material/Alert";
import Link from "next/link";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import StarIcon from "@mui/icons-material/Star";
import LoginIcon from "@mui/icons-material/Login";

export default function ReviewsPage() {
  const params = useParams();
  const { projectId } = params;

  // Session & Data state
  const [reviews, setReviews] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  
  // Loading & error states
  const [loading, setLoading] = useState(true);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [error, setError] = useState(null);

  // Form state
  const [newBody, setNewBody] = useState("");
  const [newRating, setNewRating] = useState(4);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // CSR: check session and fetch reviews on mount
  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        if (data.authenticated) {
          setCurrentUser(data.user);
        }
      } catch (err) {
        console.error("Auth check failed:", err);
      } finally {
        setLoadingAuth(false);
      }
    }

    async function fetchReviews() {
      try {
        setLoading(true);
        const res = await fetch(`/api/projects/${projectId}/reviews`);
        if (!res.ok) throw new Error("Failed to fetch reviews");
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    checkSession();
    fetchReviews();
  }, [projectId]);

  // Handle form submit (POST to custom secure API)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newBody.trim() || !currentUser) return;

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`/api/projects/${projectId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          body: newBody.trim(),
          rating: newRating,
        }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit review");
      }

      // Prepend newly created review to UI list
      setReviews((prev) => [data, ...prev]);
      setNewBody("");
      setNewRating(4);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  // Generate random avatar color from name
  const getAvatarColor = (name) => {
    const colors = ["#00ff88", "#7c4dff", "#ff6b6b", "#61dafb", "#ffab00", "#dd0031"];
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <Container maxWidth="md">
      {/* Strategy Badge */}
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2, mt: 2 }}>
        <span className="strategy-badge strategy-csr">💻 CSR — Client-Side Rendered</span>
      </Box>

      {/* Back Button */}
      <Button
        component={Link}
        href={`/projects/angular/${projectId}`}
        startIcon={<ArrowBackIcon />}
        sx={{ color: "text.secondary", mb: 3 }}
      >
        Back to Project #{projectId}
      </Button>

      {/* Header */}
      <Box className="animate-in" sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          sx={{ mb: 1, fontSize: { xs: "1.75rem", md: "2.25rem" } }}
        >
          Reviews for Project{" "}
          <Box component="span" sx={{ color: "primary.main" }}>
            #{projectId}
          </Box>
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Data fetched on the client after page load. Fully interactive.
        </Typography>
      </Box>

      {/* Add Review Block (Protected) */}
      {!loadingAuth && (
        <>
          {currentUser ? (
            <Paper
              elevation={0}
              sx={{
                p: 3,
                mb: 5,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 3,
              }}
            >
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2, flexWrap: "wrap", gap: 1 }}>
                <Typography variant="h6">Write a Review</Typography>
                <Chip
                  label={`Posting as: ${currentUser.name}`}
                  size="small"
                  sx={{
                    bgcolor: "rgba(0, 255, 136, 0.1)",
                    color: "primary.main",
                    fontWeight: 600,
                  }}
                />
              </Box>

              {submitted && (
                <Alert severity="success" sx={{ mb: 2, bgcolor: "rgba(0,255,136,0.1)", color: "primary.main" }}>
                  Review submitted successfully!
                </Alert>
              )}

              {error && (
                <Alert severity="error" sx={{ mb: 2, bgcolor: "rgba(239, 83, 80, 0.1)", color: "#ef5350" }}>
                  {error}
                </Alert>
              )}

              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  label="Your Review"
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  fullWidth
                  required
                  multiline
                  rows={3}
                  sx={{ mb: 2 }}
                  size="small"
                />
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      Rating:
                    </Typography>
                    <Rating
                      value={newRating}
                      onChange={(e, val) => setNewRating(val)}
                      icon={<StarIcon sx={{ color: "#ffab00" }} />}
                      emptyIcon={<StarIcon sx={{ color: "rgba(255,255,255,0.15)" }} />}
                    />
                  </Box>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={submitting || !newBody.trim()}
                    endIcon={submitting ? <CircularProgress size={16} /> : <SendIcon />}
                  >
                    {submitting ? "Submitting..." : "Submit Review"}
                  </Button>
                </Box>
              </Box>
            </Paper>
          ) : (
            <Paper
              elevation={0}
              sx={{
                p: 4,
                mb: 5,
                textAlign: "center",
                background: "rgba(255,255,255,0.02)",
                border: "1px dashed rgba(255,255,255,0.15)",
                borderRadius: 3,
              }}
            >
              <Typography variant="h6" sx={{ mb: 1 }}>
                Share Your Feedback
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3, maxWidth: 400, mx: "auto" }}>
                Sign in with your account to post a review and rate this project.
              </Typography>
              <Button
                component={Link}
                href="/login"
                variant="outlined"
                color="primary"
                startIcon={<LoginIcon />}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  "&:hover": {
                    bgcolor: "rgba(0, 255, 136, 0.05)",
                  },
                }}
              >
                Log In to Write a Review
              </Button>
            </Paper>
          )}
        </>
      )}

      {/* Reviews List */}
      {loading ? (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <CircularProgress sx={{ color: "primary.main" }} />
          <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
            Loading reviews...
          </Typography>
        </Box>
      ) : error && reviews.length === 0 ? (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      ) : (
        <>
          <Typography variant="h6" sx={{ mb: 3 }}>
            {reviews.length} Reviews
          </Typography>

          {reviews.length === 0 ? (
            <Typography variant="body2" color="text.secondary" sx={{ py: 4, textAlign: "center" }}>
              No reviews yet. Be the first to write one!
            </Typography>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {reviews.map((review, index) => (
                <Card
                  key={review._id || review.id || index}
                  className="animate-up"
                  sx={{
                    animationDelay: `${index * 0.05}s`,
                    "&:hover": {
                      transform: "translateY(-4px)",
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 2,
                      }}
                    >
                      <Avatar
                        sx={{
                          bgcolor: getAvatarColor(review.name || ""),
                          width: 40,
                          height: 40,
                          fontSize: "0.9rem",
                          fontWeight: 700,
                        }}
                      >
                        {(review.name || "?")[0].toUpperCase()}
                      </Avatar>
                      <Box sx={{ flex: 1 }}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 0.5,
                            flexWrap: "wrap",
                            gap: 1,
                          }}
                        >
                          <Typography
                            variant="subtitle2"
                            sx={{ textTransform: "capitalize" }}
                          >
                            {review.name}
                          </Typography>
                          <Rating
                            value={review.rating || 4}
                            readOnly
                            size="small"
                            icon={<StarIcon sx={{ color: "#ffab00", fontSize: 16 }} />}
                            emptyIcon={
                              <StarIcon
                                sx={{ color: "rgba(255,255,255,0.15)", fontSize: 16 }}
                              />
                            }
                          />
                        </Box>
                        <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: "block" }}>
                          {review.email}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {review.body}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}
        </>
      )}

      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Typography variant="caption" color="text.secondary">
          Data fetched on the client via CSR from MongoDB Atlas & Next API
        </Typography>
      </Box>
    </Container>
  );
}