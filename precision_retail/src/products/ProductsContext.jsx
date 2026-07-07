import { createContext, useContext, useState } from "react";
import { initialStoreProducts } from "./store.js";

const ProductsContext = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(initialStoreProducts);

  const addProduct = (data) =>
    setProducts((prev) => [...prev, { id: Date.now(), ...data }]);

  const updateProduct = (id, data) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));

  const deleteProduct = (id) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));

  const decreaseStock = (id, qty = 1) =>
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, stock: Math.max(0, p.stock - qty) } : p
      )
    );

  const getProduct = (id) => products.find((p) => p.id === id);

  return (
    <ProductsContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        decreaseStock,
        getProduct,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}
