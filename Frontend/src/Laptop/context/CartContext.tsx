// CartContext.tsx
import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

interface Product {
  id: string;
  product_name: string;
  price: number;
  image: string;
}

interface CartItem {
  id: string;          // cart item id
  user_id: string;
  product_id: string;
  quintity: number;
  product?: Product;   // populated from backend
}

interface CartContextType {
  cartItems: CartItem[];
  fetchCart: () => void;
  addToCart: (product_id: string) => void;
  removeFromCart: (product_id: string) => void;
  updateQuantity: (product_id: string, quintity: number) => void;
  clearCart: () => void;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { user, token } = useAuth();

  // ✅ Fetch Cart from backend
  const fetchCart = async () => {
    if (!user) return;
    try {
      const res = await axios.get( `http://localhost:8000/api/cart/get/${user.id}`, { headers: { Authorization: `Bearer ${token}` } }
      );
      setCartItems(Array.isArray(res.data) ? res.data : []); // ensure array
    } catch (error) {
      console.error("Error fetching cart:", error);
      toast.error("Failed to load cart");
    }
  };

  // Run once on login
  useEffect(() => {
    if (user) fetchCart();
  }, [user]);

  // ✅ Add to Cart
  const addToCart = async (product_id: string) => {
    if (!user) {
      toast.error("Please login first to add to cart");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:8000/api/cart/add",
        { user_id: user.id, product_id, quintity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCartItems(Array.isArray(res.data) ? res.data : []);
      toast.success("Product added to cart 🎉");
    } catch (error) {
      console.error("Error adding item:", error);
      toast.error("Failed to sync with backend");
    }
  };

  // ✅ Remove item
  const removeFromCart = async (product_id: string) => {
    try {
      const res = await axios.delete(
        `http://localhost:8000/api/cart/remove/${user?.id}/${product_id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCartItems(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error removing item:", error);
      toast.error("Failed to remove from backend");
    }
  };

  // ✅ Update quantity
  const updateQuantity = async (product_id: string, quintity: number) => {
    try {
      const res = await axios.put(
        `http://localhost:8000/api/cart/update/${user?.id}/${product_id}`,
        { quintity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCartItems(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.error("Error updating quantity:", error);
      toast.error("Failed to sync update");
    }
  };

  // ✅ Clear cart
  const clearCart = async () => {
    try {
      await axios.delete(`http://localhost:8000/api/cart/clear/${user?.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems([]);
    } catch (error) {
      console.error("Error clearing backend cart:", error);
      toast.error("Failed to clear cart");
    }
  };

  // ✅ Calculate total safely
  const total = Array.isArray(cartItems)
    ? cartItems.reduce(
        (sum, item) => sum + item.quintity * (item.product?.price || 0),
        0
      )
    : 0;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        fetchCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
