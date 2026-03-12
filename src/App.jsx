import { useState } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";

// Layout
import Header from "./features/layout/components/Header";
import Footer from "./features/layout/components/Footer";
import Content from "./features/layout/components/Content";

// Articles
import Articles from "./features/articles/components/Articles";
import Offers from "./features/articles/components/Offers";

// Auth
import Login from "./features/auth/pages/Login";

// Favorites
import Favorites from "./features/articles/components/Favorites";

function App() {
  // ── Estado global del carrito ──
  const [cart, setCart] = useState([]);

  // ── Estado global de favoritos ──
  const [favorites, setFavorites] = useState([]);

  const handleAddToCart = (articulo) => {
    setCart((prev) => {
      const exists = prev.find((c) => c.id === articulo.id);
      if (exists) {
        return prev.map((c) =>
          c.id === articulo.id ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [...prev, { ...articulo, qty: 1 }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const handleToggleFavorite = (articulo) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.id === articulo.id);
      return exists ? prev.filter((f) => f.id !== articulo.id) : [...prev, articulo];
    });
  };

  const handleRemoveFavorite = (id) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <HashRouter>
      <Header cart={cart} onRemoveCart={handleRemoveFromCart} />

      <Routes>
        <Route path="/" element={<Content />} />
        <Route
          path="/articles"
          element={
            <Articles
              onAddToCart={handleAddToCart}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          }
        />
        <Route path="/offers" element={<Offers />} />
        <Route path="/account" element={<Login />} />
        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              onRemoveFavorite={handleRemoveFavorite}
              onAddToCart={handleAddToCart}
            />
          }
        />
      </Routes>

      <Footer />
    </HashRouter>
  );
}

export default App;