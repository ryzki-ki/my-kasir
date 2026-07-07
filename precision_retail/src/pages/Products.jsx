import { useState } from "react";
import { Icon } from "../components/Icon.jsx";
import { useProducts } from "../products/ProductsContext.jsx";
import ProductRow from "../components/ProductRow.jsx";
import ProductModal from "../components/ProductModal.jsx";

function ProductsHeader() {
  return (
    <header className="fixed left-0 top-0 z-40 flex h-touch-target w-full items-center border-b border-outline-variant bg-surface px-lg">
      <div className="flex items-center gap-md">
        <Icon name="storefront" className="text-primary" />
        <h1 className="font-headline-md text-headline-md font-bold text-primary">
          Manajemen Produk
        </h1>
      </div>
    </header>
  );
}

export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const handleSave = (data) => {
    if (editing) {
      updateProduct(editing.id, data);
    } else {
      addProduct(data);
    }
    closeModal();
  };

  return (
    <div className="min-h-screen overflow-x-hidden font-body-md selection:bg-secondary-container">
      <ProductsHeader />

      <main className="mx-auto min-h-screen max-w-4xl px-md pb-32 pt-24">
        <div className="mb-lg flex items-center justify-between">
          <div>
            <p className="font-body-sm text-on-surface-variant">
              Total {products.length} Item Produk
            </p>
          </div>
          <button
            onClick={openAdd}
            className="flex items-center gap-sm rounded-full bg-primary px-lg py-sm font-label-md text-label-md text-on-primary shadow-md transition-transform active:scale-95"
          >
            <Icon name="add" />
            TAMBAH PRODUK
          </button>
        </div>

        <div className="space-y-sm">
          {products.map((product, index) => (
            <ProductRow
              key={product.id}
              product={product}
              index={index}
              onEdit={openEdit}
              onDelete={deleteProduct}
            />
          ))}
          {products.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-md py-xl text-outline opacity-50">
              <Icon name="inventory_2" className="!text-[64px]" />
              <p className="font-body-lg">Belum ada produk</p>
            </div>
          )}
        </div>
      </main>

      <ProductModal
        open={modalOpen}
        editing={editing}
        onClose={closeModal}
        onSave={handleSave}
      />
    </div>
  );
}
