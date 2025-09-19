// products.tsx
import { useEffect, useState } from "react";
import axios from "axios";

 interface Product {
  id: number;
  product_name: string;
  price: number;
  image: string | null;
  category?: "Hookah" | "flavour" | "accessories" | "Charcoal";
  discount?: number;
  size?: string;
  rating?: string;
  description: string;
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/product/get")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
      });
  }, []);

  return products;
}
