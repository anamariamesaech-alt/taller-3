import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Typography, Button, Card, CardContent, CardMedia,
  Container, Chip, IconButton
} from "@mui/material";
import Grid from "@mui/material/Grid";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

// Props:
//   favorites:        array de articulos favoritos (viene de App)
//   onRemoveFavorite: (id) => void
//   onAddToCart:      (articulo) => void
const Favorites = ({ favorites = [], onRemoveFavorite, onAddToCart }) => {
  const navigate = useNavigate();

  return (
    <Box sx={{ background: "#fff3f5", py: { xs: 4, md: 8 }, minHeight: "100vh" }}>
      <Container maxWidth="lg">

        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: { xs: 3, md: 6 } }}>
          <IconButton onClick={() => navigate("/articles")} size="small">
            <ArrowBackIcon sx={{ color: "#ff6b81" }} />
          </IconButton>
          <Typography variant="h4" fontWeight="bold" sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}>
            💖 Mis Favoritos
          </Typography>
        </Box>

        {favorites.length === 0 ? (
          <Box sx={{ textAlign: "center", mt: 10 }}>
            <FavoriteIcon sx={{ fontSize: 64, color: "#ffb3c1", mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              Aún no tienes favoritos
            </Typography>
            <Button
              variant="outlined"
              onClick={() => navigate("/articles")}
              sx={{ mt: 2, borderColor: "#ff6b81", color: "#ff6b81" }}
            >
              Ver productos
            </Button>
          </Box>
        ) : (
          <Grid container spacing={{ xs: 2, md: 4 }}>
            {favorites.map((articulo) => (
              <Grid key={articulo.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card sx={{ borderRadius: 3, height: "100%", display: "flex", flexDirection: "column", transition: "0.3s", "&:hover": { transform: "translateY(-6px)", boxShadow: 8 } }}>
                  <Box sx={{ position: "relative" }}>
                    <CardMedia
                      component="img"
                      image={articulo.imagen}
                      alt={articulo.nombre}
                      sx={{ height: { xs: 180, sm: 200, md: 220 }, objectFit: "cover" }}
                    />
                    {/* Corazón relleno — al clicar quita de favoritos */}
                    <IconButton
                      onClick={() => onRemoveFavorite(articulo.id)}
                      size="small"
                      sx={{
                        position: "absolute", top: 8, right: 8,
                        backgroundColor: "rgba(255,255,255,0.85)",
                        "&:hover": { backgroundColor: "#fff" },
                      }}
                    >
                      <FavoriteIcon sx={{ color: "#ff6b81", fontSize: 20 }} />
                    </IconButton>
                  </Box>

                  <CardContent sx={{ textAlign: "center", flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", p: { xs: 1.5, md: 2 } }}>
                    <Box>
                      <Chip label={articulo.categoria} size="small" sx={{ mb: 1, backgroundColor: "#ffe4ec", color: "#c0395a" }} />
                      <Typography variant="h6" sx={{ fontSize: { xs: "0.95rem", md: "1.1rem" }, fontWeight: 600 }}>
                        {articulo.nombre}
                      </Typography>
                      <Typography sx={{ fontWeight: "bold", color: "#d2691e", mt: 0.5, fontSize: "1rem" }}>
                        ${articulo.precio.toLocaleString("es-CO")}
                      </Typography>
                    </Box>
                    <Button
                      variant="contained" fullWidth
                      onClick={() => onAddToCart && onAddToCart(articulo)}
                      startIcon={<ShoppingCartIcon />}
                      sx={{ mt: 2, background: "#ff6b81", borderRadius: 2, textTransform: "none", fontWeight: 600, "&:hover": { background: "#e05570" } }}
                    >
                      Agregar al carrito
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Favorites;