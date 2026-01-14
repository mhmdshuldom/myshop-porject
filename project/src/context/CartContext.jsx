import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem("cart") || "[]");
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  function addToCart(p) {
    if (!p || p.id == null) return;

    // Some APIs return image or images[]
    const img =
      p.image || (Array.isArray(p.images) ? p.images[0] : "") || "";

    setItems((prev) => {
      const idx = prev.findIndex((x) => x.id === p.id);

      if (idx !== -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: (copy[idx].qty || 1) + 1 };
        return copy;
      }

      return [
        ...prev,
        {
          id: p.id,
          title: p.title,
          price: Number(p.price) || 0,
          image: img,
          qty: 1,
        },
      ];
    });
  }

  function removeFromCart(id) {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }

  function inc(id) {
    setItems((prev) =>
      prev.map((x) => (x.id === id ? { ...x, qty: (x.qty || 1) + 1 } : x))
    );
  }

  function dec(id) {
    setItems((prev) =>
      prev
        .map((x) => (x.id === id ? { ...x, qty: (x.qty || 1) - 1 } : x))
        .filter((x) => x.qty > 0)
    );
  }

  function clearCart() {
    setItems([]);
    try {
      localStorage.removeItem("cart");
    } catch {
      // ignore
    }
  }

  const total = useMemo(
    () => items.reduce((s, x) => s + (Number(x.price) || 0) * (Number(x.qty) || 1), 0),
    [items]
  );

  const count = useMemo(
    () => items.reduce((s, x) => s + (Number(x.qty) || 1), 0),
    [items]
  );

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, inc, dec, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
