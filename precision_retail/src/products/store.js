export const initialStoreProducts = [
  { id: 1, name: "Aqua 600ml", price: 5000, stock: 45, category: "Drinks", image: "" },
  { id: 2, name: "Indomie Goreng", price: 3500, stock: 120, category: "Food", image: "" },
  { id: 3, name: "Chitato Sapi Panggang", price: 12500, stock: 24, category: "Snacks", image: "" },
  { id: 4, name: "Coca Cola 330ml", price: 8000, stock: 50, category: "Drinks", image: "" },
  { id: 5, name: "Oreo Original", price: 9000, stock: 8, category: "Snacks", image: "" },
  { id: 6, name: "Kopi Kenangan", price: 22000, stock: 15, category: "Drinks", image: "" },
  { id: 7, name: "Roti Sisir Premium", price: 15000, stock: 12, category: "Food", image: "" },
  { id: 8, name: "Teh Botol Sosro", price: 6000, stock: 80, category: "Drinks", image: "" },
  { id: 9, name: "Kopi Arabika 250g", price: 85000, stock: 5, category: "Drinks", image: "" },
  { id: 10, name: "Susu Oat Barista", price: 42500, stock: 42, category: "Drinks", image: "" },
  { id: 11, name: "Paper Filter V60", price: 65000, stock: 120, category: "Food", image: "" },
  { id: 12, name: "Bubuk Cokelat Premium", price: 120000, stock: 1, category: "Food", image: "" },
  { id: 13, name: "Sirup Karamel 750ml", price: 98000, stock: 18, category: "Drinks", image: "" },
];

export const categories = ["All", "Snacks", "Drinks", "Food"];

export const formatRupiah = (value) =>
  `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
