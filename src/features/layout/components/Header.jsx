import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  AppBar, Toolbar, Typography, Box, TextField, IconButton, Badge,
  Drawer, List, ListItem, ListItemIcon, ListItemText, InputAdornment,
  Divider, Avatar, Button
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import HomeTwoToneIcon from "@mui/icons-material/HomeTwoTone";
import AutoAwesomeTwoToneIcon from "@mui/icons-material/AutoAwesomeTwoTone";
import LocalOfferTwoToneIcon from "@mui/icons-material/LocalOfferTwoTone";
import PeopleAltTwoToneIcon from "@mui/icons-material/PeopleAltTwoTone";
import ArticleTwoToneIcon from "@mui/icons-material/ArticleTwoTone";
import FavoriteTwoToneIcon from "@mui/icons-material/FavoriteTwoTone";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCartOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

const menuItems = [
  { text: "Inicio", icon: <HomeTwoToneIcon />, path: "/" },
  { text: "Artículos", icon: <ArticleTwoToneIcon />, path: "/articles" },
  { text: "Ofertas", icon: <LocalOfferTwoToneIcon />, path: "/offers" },
  { text: "Mi Cuenta", icon: <PeopleAltTwoToneIcon />, path: "/account" },
  { text: "Favoritos", icon: <FavoriteTwoToneIcon />, path: "/favorites" },
  { text: "Compras", icon: <AutoAwesomeTwoToneIcon />, path: "/purchases" },
];

const navLinkSx = {
  color: "inherit",
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
  gap: "6px",
  px: 1.2,
  py: 0.5,
  borderRadius: 1,
  fontSize: "0.85rem",
  fontWeight: 500,
  transition: "background 0.2s",
  "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
  "&.active": {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderBottom: "2px solid #f5a0b5",
  },
};

// ─────────────────────────────────────────────────────────
// Props:
//   cart:         array de productos en el carrito
//   onRemoveCart: (id) => void  — eliminar producto del carrito
// ─────────────────────────────────────────────────────────
const Header = ({ cart = [], onRemoveCart }) => {
  const [openMenu, setOpenMenu] = useState(false);
  const [openCart, setOpenCart] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const toggleDrawer = () => setOpenMenu((prev) => !prev);

  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);
  const cartTotal = cart.reduce((sum, c) => sum + c.precio * c.qty, 0);

  return (
    <>
      <AppBar
        position="fixed"
        sx={{ backgroundColor: "#111", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

          {/* LOGO */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {isMobile && (
              <IconButton color="inherit" onClick={toggleDrawer}>
                <MenuIcon />
              </IconButton>
            )}
            <Typography
              component={NavLink}
              to="/"
              sx={{ fontWeight: 800, color: "#fff", textDecoration: "none", "&:hover": { color: "#f5a0b5" } }}
            >
              🍬 Dulce Delicia
            </Typography>
          </Box>

          {/* NAV DESKTOP */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 1 }}>
              {menuItems.map(({ text, icon, path }) => (
                <Box key={text} component={NavLink} to={path} sx={navLinkSx}>
                  {icon}
                  {text}
                </Box>
              ))}
            </Box>
          )}

          {/* BUSCADOR + CARRITO */}
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            <TextField
              size="small"
              placeholder="Buscar..."
              sx={{
                width: 180,
                "& .MuiOutlinedInput-root": {
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderRadius: "20px",
                  color: "#fff",
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <SearchRoundedIcon sx={{ color: "#fff" }} />
                  </InputAdornment>
                ),
              }}
            />

            {/* ── Ícono carrito → abre drawer ── */}
            <IconButton color="inherit" onClick={() => setOpenCart(true)}>
              <Badge badgeContent={cartCount} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* DRAWER MOBILE MENÚ */}
      <Drawer
        anchor="left"
        open={openMenu}
        onClose={toggleDrawer}
        PaperProps={{ sx: { width: 250, backgroundColor: "#111", color: "#fff" } }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", p: 2 }}>
          <Typography fontWeight={800}>🍬 Dulce Delicia</Typography>
          <IconButton color="inherit" onClick={toggleDrawer}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List>
          {menuItems.map(({ text, icon, path }) => (
            <ListItem
              key={text}
              component={NavLink}
              to={path}
              onClick={toggleDrawer}
              sx={{ color: "#fff", "&.active": { color: "#f5a0b5" } }}
            >
              <ListItemIcon sx={{ color: "inherit" }}>{icon}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* ── DRAWER CARRITO ── */}
      <Drawer
        anchor="right"
        open={openCart}
        onClose={() => setOpenCart(false)}
        PaperProps={{ sx: { width: { xs: 300, sm: 360 } } }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>

          {/* Header del drawer */}
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, py: 1.5, backgroundColor: "#ff6b81" }}>
            <Typography variant="h6" fontWeight={700} color="#fff">
              🛒 Mi Carrito
            </Typography>
            <IconButton onClick={() => setOpenCart(false)} sx={{ color: "#fff" }}>
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Items */}
          <Box sx={{ flexGrow: 1, overflowY: "auto", p: 1 }}>
            {cart.length === 0 ? (
              <Box sx={{ textAlign: "center", mt: 8 }}>
                <ShoppingCartIcon sx={{ fontSize: 60, color: "#ffb3c1" }} />
                <Typography color="text.secondary" mt={2}>
                  Tu carrito está vacío
                </Typography>
              </Box>
            ) : (
              <List disablePadding>
                {cart.map((item) => (
                  <React.Fragment key={item.id}>
                    <ListItem
                      secondaryAction={
                        <IconButton edge="end" onClick={() => onRemoveCart && onRemoveCart(item.id)}>
                          <DeleteOutlineIcon sx={{ color: "#ff6b81" }} />
                        </IconButton>
                      }
                      sx={{ py: 1.5 }}
                    >
                      <Avatar
                        src={item.imagen}
                        variant="rounded"
                        sx={{ width: 52, height: 52, mr: 1.5 }}
                      />
                      <ListItemText
                        primary={
                          <Typography fontWeight={600} fontSize="0.88rem">
                            {item.nombre}
                          </Typography>
                        }
                        secondary={
                          <Box>
                            <Typography fontSize="0.78rem" color="text.secondary">x{item.qty}</Typography>
                            <Typography fontSize="0.85rem" color="#d2691e" fontWeight={700}>
                              ${(item.precio * item.qty).toLocaleString("es-CO")}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    <Divider component="li" />
                  </React.Fragment>
                ))}
              </List>
            )}
          </Box>

          {/* Footer total */}
          {cart.length > 0 && (
            <Box sx={{ p: 2, borderTop: "1px solid #ffe4ec" }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                <Typography fontWeight={700}>Total:</Typography>
                <Typography fontWeight={700} color="#d2691e">
                  ${cartTotal.toLocaleString("es-CO")}
                </Typography>
              </Box>
              <Button
                variant="contained"
                fullWidth
                sx={{
                  background: "#ff6b81",
                  borderRadius: 2,
                  textTransform: "none",
                  fontWeight: 700,
                  py: 1.2,
                  "&:hover": { background: "#e05570" },
                }}
              >
                Finalizar pedido
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>

      <Toolbar />
    </>
  );
};

export default Header;