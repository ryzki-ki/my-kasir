import { useEffect, useState } from "react";
import { Icon } from "./Icon.jsx";
import { categories } from "../products/store.js";

export default function ProductModal({ open, editing, onClose, onSave }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("Drinks");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (open) {
      setName(editing ? editing.name : "");
      setPrice(editing ? String(editing.price) : "");
      setStock(editing ? String(editing.stock) : "");
      setCategory(editing ? editing.category || "Drinks" : "Drinks");
      setImage(editing ? editing.image || "" : "");
    }
  }, [open, editing]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      name: name.trim(),
      price: parseInt(price, 10) || 0,
      stock: parseInt(stock, 10) || 0,
      category,
      image,
    });
  };

  return (
    <div
      className={`modal-overlay fixed inset-0 z-[60] flex items-end justify-center transition-all duration-300 ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
      onClick={onClose}
    >
      <div
        className={`w-full max-w-lg transform rounded-t-xl bg-surface-container-lowest p-lg shadow-2xl transition-transform duration-300 ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-xl flex items-center justify-between">
          <h2 className="font-headline-md text-headline-md">
            {editing ? "Edit Produk" : "Tambah Produk Baru"}
          </h2>
          <button
            onClick={onClose}
            className="rounded-full p-sm text-on-surface-variant hover:bg-surface-container-high"
          >
            <Icon name="close" />
          </button>
        </div>

        <form className="space-y-md" onSubmit={handleSubmit}>
          <div className="space-y-xs">
            <label className="font-label-md text-label-md text-on-surface-variant">
              Foto Produk
            </label>
            <div className="flex items-center gap-md">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-container-high">
                {image ? (
                  <img src={image} alt="Preview" className="h-full w-full object-cover" />
                ) : (
                  <Icon name="inventory_2" className="text-on-surface-variant" />
                )}
              </div>
              <label className="flex cursor-pointer items-center gap-sm rounded-lg bg-surface-container px-md py-sm font-label-md text-label-md text-primary transition-colors hover:bg-surface-container-high">
                <Icon name="photo_camera" />
                Pilih Foto
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
              </label>
              {image && (
                <button
                  type="button"
                  onClick={() => setImage("")}
                  className="rounded-full p-sm text-error transition-all hover:bg-error-container"
                >
                  <Icon name="delete" />
                </button>
              )}
            </div>
          </div>
          <div className="space-y-xs">
            <label className="font-label-md text-label-md text-on-surface-variant">
              Nama Produk
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Kopi Espresso"
              className="w-full rounded-lg border-none bg-surface-container p-md text-body-md outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-md">
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant">
                Harga (Rp)
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                className="w-full rounded-lg border-none bg-surface-container p-md text-body-md outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant">
                Jumlah Stok
              </label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="0"
                className="w-full rounded-lg border-none bg-surface-container p-md text-body-md outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div className="space-y-xs">
            <label className="font-label-md text-label-md text-on-surface-variant">
              Kategori
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full appearance-none rounded-lg border-none bg-surface-container p-md font-body-md text-on-surface outline-none focus:ring-2 focus:ring-primary"
            >
              {categories
                .filter((c) => c !== "All")
                .map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
            </select>
          </div>
          <div className="pt-lg">
            <button
              type="submit"
              className="w-full rounded-full bg-primary py-md font-headline-sm text-headline-sm text-on-primary shadow-lg transition-transform active:scale-95"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
