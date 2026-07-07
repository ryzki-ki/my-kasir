import { Icon } from "./Icon.jsx";
import ProductCard from "./ProductCard.jsx";
import CategoryFilter from "./CategoryFilter.jsx";

export default function ProductGrid({ products, activeCategory, onSelectCategory, onAdd }) {
  return (
    <div className="space-y-md">
      <CategoryFilter active={activeCategory} onSelect={onSelectCategory} />
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-md py-xl text-outline opacity-50">
          <Icon name="search_off" className="!text-[64px]" />
          <p className="font-body-lg">Produk tidak ditemukan</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-md">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} />
          ))}
        </div>
      )}
    </div>
  );
}
