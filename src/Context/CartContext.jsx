import { createContext, useContext, useEffect, useMemo, useReducer } from "react";

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const p = action.payload;
      const existing = state.find((i) => i.id === p.id);
      if (existing) {
        return state.map((i) =>
          i.id === p.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
    
      const price = Number(p.salePrice ?? p.price ?? 0);
      return [...state, { ...p, price, qty: 1 }];
    }
    case "INCREMENT": {
      const id = action.payload;
      return state.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
    }
    case "DECREMENT": {
      const id = action.payload;
      return state.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, i.qty - 1) } : i
      );
    }
    case "REMOVE": {
      const id = action.payload;
      return state.filter((i) => i.id !== id);
    }
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

const loadInitial = () => {
  try {
    const raw = localStorage.getItem("cart");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadInitial);

  //localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

 
  const addToCart = (product) => dispatch({ type: "ADD", payload: product });
  const increment = (id) => dispatch({ type: "INCREMENT", payload: id });
  const decrement = (id) => dispatch({ type: "DECREMENT", payload: id });
  const remove = (id) => dispatch({ type: "REMOVE", payload: id });
  const clear = () => dispatch({ type: "CLEAR" });

  // Selectors 
  const totalItems = useMemo(
    () => cart.reduce((sum, i) => sum + i.qty, 0),
    [cart]
  );
  const subtotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.price * i.qty, 0),
    [cart]
  );

  const value = {
    cart,
    addToCart,
    increment,
    decrement,
    remove,
    clear,
    totalItems,
    subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
