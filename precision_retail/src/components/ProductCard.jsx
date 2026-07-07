import { Icon } from "./Icon.jsx";

export default function ProductCard({ product, onAdd }) {
  return (
    <div
      onClick={() => onAdd(product.id)}
      className="flex cursor-pointer flex-col overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm transition-all active:scale-95 active:border-primary"
    >
      <div className="relative h-32 overflow-hidden bg-surface-container-low">
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface-container-high to-surface-container-low">
          <Icon name="inventory_2" className="text-outline-variant !text-5xl" />
        </div>
        {product.stock < 10 && (
          <span className="absolute right-2 top-2 rounded-full bg-error-container px-2 py-0.5 text-[10px] font-bold text-on-error-container">
            LOW STOCK
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col justify-between gap-xs p-md">
        <p className="line-clamp-2 font-body-md text-on-surface">{product.name}</p>
        <div className="mt-sm flex items-end justify-between">
          <span className="text-[10px] uppercase text-on-surface-variant">
            Stock: {product.stock}
          </span>
          <span className="font-label-md text-label-md font-bold text-primary">
            Rp {product.price.toLocaleString("id-ID")}
          </span>
        </div>
      </div>
    </div>
  );
}
