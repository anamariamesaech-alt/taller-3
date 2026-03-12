import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Typography, Button, Card, CardContent, CardMedia,
  Container, Chip, Snackbar, Alert, IconButton
} from "@mui/material";
import Grid from "@mui/material/Grid";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";

const articulos = [
  { id: 1, nombre: "Pastel de Chocolate", precio: 35000, categoria: "Pasteles", imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
  { id: 2, nombre: "Cupcakes de Vainilla", precio: 12000, categoria: "Cupcakes", imagen: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d" },
  { id: 3, nombre: "Cheesecake de Fresa", precio: 28000, categoria: "Tartas", imagen: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad" },
  { id: 4, nombre: "Galletas Artesanales", precio: 15000, categoria: "Galletas", imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e" },
  { id: 5, nombre: "Brownies de Chocolate", precio: 10000, categoria: "Brownies", imagen: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c" },
  { id: 6, nombre: "Tarta de Limón", precio: 22000, categoria: "Tartas", imagen: "https://images.unsplash.com/photo-1565958011703-44f9829ba187" },
];

// Props:
//   onAddToCart:      (articulo) => void
//   favorites:        array de articulos favoritos (viene de App)
//   onToggleFavorite: (articulo) => void
const Articles = ({ onAddToCart, favorites = [], onToggleFavorite }) => {
  const navigate = useNavigate();
  const [snackbar, setSnackbar] = useState({ open: false, msg: "", severity: "success" });

  const isFav = (id) => favorites.some((f) => f.id === id);

  const handleToggleFavorite = (articulo) => {
    const yaEsFav = isFav(articulo.id);
    onToggleFavorite(articulo);
    if (!yaEsFav) {
      setSnackbar({ open: true, msg: "¡Agregado a Favoritos! 💖", severity: "success" });
      navigate("/favorites");
    } else {
      setSnackbar({ open: true, msg: "Eliminado de Favoritos", severity: "info" });
    }
  };

  const handleAddToCart = (articulo) => {
    if (onAddToCart) onAddToCart(articulo);
    setSnackbar({ open: true, msg: "¡Producto agregado al carrito! 🛒", severity: "success" });
  };

  return (
    <Box sx={{ background: "#fff3f5", py: { xs: 4, md: 8 }, minHeight: "100vh" }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: { xs: 3, md: 6 } }}>
          <Typography variant="h4" fontWeight="bold" sx={{ fontSize: { xs: "1.5rem", md: "2rem" } }}>
            🍰 Nuestros Postres
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 2, md: 4 }}>
          {articulos.map((articulo) => (
            <Grid key={articulo.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card sx={{ borderRadius: 3, height: "100%", display: "flex", flexDirection: "column", transition: "0.3s", "&:hover": { transform: "translateY(-6px)", boxShadow: 8 } }}>
                <Box sx={{ position: "relative" }}>
                  <CardMedia
                    component="img"
                    image={articulo.imagen}
                    alt={articulo.nombre}
                    sx={{ height: { xs: 180, sm: 200, md: 220 }, objectFit: "cover" }}
                  />
                  <IconButton
                    onClick={() => handleToggleFavorite(articulo)}
                    size="small"
                    sx={{
                      position: "absolute", top: 8, right: 8,
                      backgroundColor: "rgba(255,255,255,0.85)",
                      "&:hover": { backgroundColor: "#fff" },
                      "&:active": { transform: "scale(1.3)" },
                      transition: "transform 0.15s",
                    }}
                  >
                    {isFav(articulo.id)
                      ? <FavoriteIcon sx={{ color: "#ff6b81", fontSize: 20 }} />
                      : <FavoriteBorderIcon sx={{ fontSize: 20 }} />}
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
                    onClick={() => handleAddToCart(articulo)}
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
      </Container>

      <Snackbar open={snackbar.open} autoHideDuration={2000} onClose={() => setSnackbar((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert severity={snackbar.severity} sx={{ width: "100%" }}>{snackbar.msg}</Alert>
      </Snackbar>
    </Box>
  );
};

export default Articles;