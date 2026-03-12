import React from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import GitHubIcon from "@mui/icons-material/GitHub";

export const Content = () => {
  return (
    <Box>

      {/* ── HERO ── */}
      <Box
        sx={{
          height: { xs: "60vh", md: "80vh" },
          backgroundImage:
            "url(https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1600&q=60)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Box
          sx={{
            backgroundColor: "rgba(0,0,0,0.6)",
            p: { xs: 3, md: 6 },
            borderRadius: 3,
            textAlign: "center",
            maxWidth: "600px",
          }}
        >
          <Typography
            variant="h3"
            color="white"
            fontWeight="bold"
            sx={{ fontSize: { xs: "28px", md: "48px" } }}
          >
            Dulce Delicia
          </Typography>
          <Typography color="white" sx={{ mt: 2 }}>
            Los mejores postres y pasteles hechos con amor
          </Typography>
          <Button
            variant="contained"
            sx={{
              mt: 3,
              backgroundColor: "#fff",
              color: "#000",
              fontWeight: "bold",
            }}
          >
            Ver menú
          </Button>
        </Box>
      </Box>

      {/* ── CATEGORÍAS ── */}
      <Container sx={{ mt: 10 }}>
        <Typography variant="h4" textAlign="center" mb={6}>
          Categorías
        </Typography>

        <Grid container spacing={4}>
          {[
            {
              nombre: "Pasteles",
              img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=60",
            },
            {
              nombre: "Cupcakes",
              img: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=800&q=60",
            },
            {
              nombre: "Postres",
              img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=800&q=60",
            },
            {
              nombre: "Galletas",
              img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=60",
            },
          ].map((cat, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Card
                sx={{
                  height: 260,
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": { transform: "scale(1.05)", boxShadow: 8 },
                }}
              >
                <CardMedia
                  component="img"
                  image={cat.img}
                  sx={{ height: 180, objectFit: "cover" }}
                />
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography fontWeight="bold">{cat.nombre}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ── PRODUCTOS DESTACADOS ── */}
      <Container sx={{ mt: 12 }}>
        <Typography variant="h4" textAlign="center" mb={6}>
          Postres Destacados
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {[
            {
              nombre: "Pastel de Chocolate",
              precio: "$35.000",
              img: "https://img.freepik.com/premium-photo/heartshaped-chocolate-cake-slice-with-berries_659326-3245.jpg",
            },
            {
              nombre: "Cupcake de Vainilla",
              precio: "$8.000",
              img: "https://images.unsplash.com/photo-1587248720327-8eb72564be1e?auto=format&fit=crop&w=800&q=60",
            },
            {
              nombre: "Cheesecake de Fresa",
              precio: "$28.000",
              img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=60",
            },
          ].map((prod, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Card
                sx={{
                  height: 430,
                  borderRadius: 3,
                  transition: "0.3s",
                  "&:hover": { transform: "translateY(-8px)", boxShadow: 8 },
                }}
              >
                <CardMedia
                  component="img"
                  image={prod.img}
                  sx={{ height: 240, objectFit: "cover" }}
                />
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography variant="h6">{prod.nombre}</Typography>
                  <Typography
                    sx={{ mt: 1, fontWeight: "bold", fontSize: "18px" }}
                  >
                    {prod.precio}
                  </Typography>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 3, backgroundColor: "#d2691e" }}
                  >
                    Añadir al carrito
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* ── SECCIÓN REPOSITORIO ── */}
      <Container sx={{ mt: 12, mb: 8 }}>
        <Box
          sx={{
            backgroundColor: "#e8f0fe",
            borderRadius: 4,
            py: { xs: 5, md: 7 },
            px: { xs: 3, md: 6 },
            textAlign: "center",
            boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
          }}
        >
          <Typography
            variant="h4"
            fontWeight={800}
            sx={{ mb: 2, fontSize: { xs: "1.6rem", md: "2rem" } }}
          >
            Explora el código del proyecto
          </Typography>

          <Typography
            color="text.secondary"
            sx={{ maxWidth: 580, mx: "auto", mb: 4, fontSize: "1rem", lineHeight: 1.7 }}
          >
            Este proyecto fue desarrollado con <strong>React</strong> y{" "}
            <strong>Material UI</strong> como una landing page moderna para
            administración de productos. Puedes revisar el código completo,
            aprender de su estructura o usarlo como base para tus propios
            proyectos.
          </Typography>

          <Button
            variant="outlined"
            size="large"
            startIcon={<GitHubIcon />}
            href="https://github.com/anamariamesaech-alt/taller-3.git"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              borderRadius: 3,
              px: 4,
              py: 1.4,
              fontWeight: 700,
              textTransform: "none",
              fontSize: "1rem",
              borderColor: "#1a73e8",
              color: "#1a73e8",
              backgroundColor: "#fff",
              "&:hover": {
                backgroundColor: "#1a73e8",
                color: "#fff",
                borderColor: "#1a73e8",
              },
              transition: "all 0.25s ease",
            }}
          >
            Ver repositorio en GitHub
          </Button>
        </Box>
      </Container>

    </Box>
  );
};

export default Content;