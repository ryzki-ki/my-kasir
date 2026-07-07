import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProducts } from "../products/ProductsContext.jsx";
import { useTransactions } from "../transactions/TransactionsContext.jsx";
import Header from "../components/Header.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import CartFab from "../components/CartFab.jsx";
import CartDrawer from "../components/CartDrawer.jsx";
import PaymentModal from "../components/PaymentModal.jsx";
import SuccessOverlay from "../components/SuccessOverlay.jsx";

export default function Cashier() {
  const { products, decreaseStock } = useProducts();
  const { addTransaction } = useTransactions();
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [cash, setCash] = useState("");
  const [lastTxnId, setLastTxnId] = useState(null);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );
  const change = Math.max(0, (parseInt(cash, 10) || 0) - total);
  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchCategory =
        activeCategory === "All" || p.category === activeCategory;
      const matchSearch = q === "" || p.name.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }, [products, activeCategory, search]);

  const count = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const addToCart = (id) => {
    const product = products.find((p) => p.id === id);
    if (!product || product.stock <= 0) return;
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) {
        if (existing.qty >= product.stock) return prev;
        return prev.map((i) =>
          i.id === id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    const product = products.find((p) => p.id === id);
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id !== id) return i;
          const next = i.qty + delta;
          if (delta > 0 && product && next > product.stock) return i;
          return { ...i, qty: next };
        })
        .filter((i) => i.qty > 0)
    );
  };

  const openPayment = () => {
    if (cart.length === 0) return;
    setCartOpen(false);
    setPaymentOpen(true);
  };

  const processSuccess = () => {
    const txn = addTransaction({
      items: cart,
      total,
      cash: parseInt(cash, 10) || 0,
      change,
    });
    cart.forEach((item) => decreaseStock(item.id, item.qty));
    setLastTxnId(txn.id);
    setCash("");
    setPaymentOpen(false);
    setSuccessOpen(true);
  };

  const resetApp = () => {
    setCart([]);
    setSuccessOpen(false);
    setCartOpen(false);
    if (lastTxnId) {
      const id = lastTxnId;
      setLastTxnId(null);
      navigate(`/receipt/${id}`);
    }
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background text-on-background">
      <Header />

      <main className="flex-1 overflow-y-auto pb-32">
        <div className="sticky top-0 z-30 space-y-md bg-background p-md">
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-md text-outline">
              search
            </span>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest py-sm pl-xl pr-md outline-none transition-all focus:border-transparent focus:ring-2 focus:ring-primary"
            />
          </div>
          <ProductGrid
            products={filteredProducts}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            onAdd={addToCart}
          />
        </div>
      </main>

      <CartFab total={total} count={count} onClick={() => setCartOpen(true)} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        total={total}
        onUpdateQty={updateQty}
        onCheckout={openPayment}
      />

      <PaymentModal
        open={paymentOpen}
        total={total}
        cash={cash}
        setCash={setCash}
        onClose={() => setPaymentOpen(false)}
        onConfirm={processSuccess}
      />

      <SuccessOverlay open={successOpen} onReset={resetApp} />
    </div>
  );
}
