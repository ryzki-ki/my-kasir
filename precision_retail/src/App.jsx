import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, ProtectedRoute } from "./auth/AuthContext.jsx";
import { ProductsProvider } from "./products/ProductsContext.jsx";
import { TransactionsProvider } from "./transactions/TransactionsContext.jsx";
import Layout from "./components/Layout.jsx";
import Login from "./pages/Login.jsx";
import Cashier from "./pages/Cashier.jsx";
import Products from "./pages/Products.jsx";
import History from "./pages/History.jsx";
import Receipt from "./pages/Receipt.jsx";

export default function App() {
  return (
    <AuthProvider>
      <ProductsProvider>
        <TransactionsProvider>
          <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Cashier />} />
            <Route path="/products" element={<Products />} />
            <Route path="/history" element={<History />} />
            <Route path="/receipt/:id" element={<Receipt />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </TransactionsProvider>
      </ProductsProvider>
    </AuthProvider>
  );
}
