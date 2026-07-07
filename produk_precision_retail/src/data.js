export const initialProducts = [
  { id: 1, name: "Kopi Arabika 250g", price: 85000, stock: 5 },
  { id: 2, name: "Susu Oat Barista", price: 42500, stock: 42 },
  { id: 3, name: "Paper Filter V60", price: 65000, stock: 120 },
  { id: 4, name: "Bubuk Cokelat Premium", price: 120000, stock: 1 },
  { id: 5, name: "Sirup Karamel 750ml", price: 98000, stock: 18 },
];

export const formatRupiah = (value) =>
  `Rp ${Number(value || 0).toLocaleString("id-ID")}`;
