import { Icon } from "./Icon.jsx";

function StockBadge({ stock }) {
  if (stock <= 1) {
    return (
      <div className="flex items-center gap-xs rounded-full bg-error px-sm py-[2px] text-on-error">
        <Icon name="emergency" className="!text-[14px]" filled />
        <span className="font-label-md text-[12px] font-bold">Stok: {stock}</span>
      </div>
    );
  }
  if (stock < 10) {
    return (
      <div className="flex items-center gap-xs rounded-full bg-error-container px-sm py-[2px] text-on-error-container">
        <Icon name="warning" className="!text-[14px]" filled />
        <span className="font-label-md text-[12px] font-bold">Stok: {stock}</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-xs rounded-full bg-secondary-container px-sm py-[2px] text-on-secondary-container">
      <span className="font-label-md text-[12px] font-bold">Stok: {stock}</span>
    </div>
  );
}

export default function ProductRow({ product, index, onEdit, onDelete }) {
  return (
    <div
      className="fade-in flex items-center gap-md border border-outline-variant bg-surface-container-lowest p-md transition-colors hover:bg-surface-container"
      style={{ animationDelay: `${0.05 * (index + 1)}s` }}
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-container-high">
        {product.image ? (
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <Icon name="inventory_2" className="text-on-surface-variant" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-headline-sm text-headline-sm">{product.name}</h3>
        <div className="mt-xs flex items-center gap-md">
          <span className="font-label-md text-label-md text-primary">
            Rp {Number(product.price).toLocaleString("id-ID")}
          </span>
          <StockBadge stock={product.stock} />
        </div>
      </div>
      <div className="flex items-center gap-sm">
        <button
          onClick={() => onEdit(product)}
          className="rounded-full p-sm text-on-surface-variant transition-all active:scale-90 hover:bg-surface-container-highest"
        >
          <Icon name="edit" />
        </button>
        <button
          onClick={() => onDelete(product.id)}
          className="rounded-full p-sm text-error transition-all active:scale-90 hover:bg-error-container"
        >
          <Icon name="delete" />
        </button>
      </div>
    </div>
  );
}
