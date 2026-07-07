export const products = [
  { id: 1, name: "Aqua 600ml", price: 5000, stock: 45, category: "Drinks" },
  { id: 2, name: "Indomie Goreng", price: 3500, stock: 120, category: "Food" },
  { id: 3, name: "Chitato Sapi Panggang", price: 12500, stock: 24, category: "Snacks" },
  { id: 4, name: "Coca Cola 330ml", price: 8000, stock: 50, category: "Drinks" },
  { id: 5, name: "Oreo Original", price: 9000, stock: 8, category: "Snacks" },
  { id: 6, name: "Kopi Kenangan", price: 22000, stock: 15, category: "Drinks" },
  { id: 7, name: "Roti Sisir Premium", price: 15000, stock: 12, category: "Food" },
  { id: 8, name: "Teh Botol Sosro", price: 6000, stock: 80, category: "Drinks" },
];

export const categories = ["All", "Snacks", "Drinks", "Food"];

export const formatRupiah = (value) =>
  `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
