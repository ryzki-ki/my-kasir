import { Icon } from "./Icon.jsx";
import { formatRupiah } from "../data.js";

export default function CartFab({ total, count, onClick }) {
  return (
    <div className="fixed bottom-24 right-md z-40 transition-transform duration-300">
      <button
        onClick={onClick}
        className="flex h-[56px] items-center gap-md rounded-xl bg-primary px-lg shadow-lg transition-transform duration-200 hover:bg-surface-tint active:scale-95"
      >
        <div className="relative">
          <Icon name="shopping_cart" className="text-white" />
          {count > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-error text-[10px] font-bold text-white">
              {count}
            </span>
          )}
        </div>
        <div className="text-left">
          <p className="text-[10px] font-bold uppercase leading-none opacity-80 text-white">
            View Cart
          </p>
          <p className="font-label-md text-label-md text-white">
            {formatRupiah(total)}
          </p>
        </div>
      </button>
    </div>
  );
}
