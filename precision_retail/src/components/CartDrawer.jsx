import { Icon } from "./Icon.jsx";
import { formatRupiah } from "../data.js";

export default function CartDrawer({ open, onClose, cart, total, onUpdateQty, onCheckout }) {
  return (
    <div
      className={`fixed inset-0 z-[60] flex flex-col justify-end bg-black/40 backdrop-blur-sm transition-transform duration-500 ${
        open ? "translate-y-0" : "translate-y-full"
      }`}
      onClick={onClose}
    >
      <div
        className="flex h-[751px] max-h-[90%] flex-col rounded-t-xl bg-surface-container-lowest shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-outline-variant p-md">
          <h2 className="font-headline-sm text-headline-sm text-primary">
            Transaction Detail
          </h2>
          <button
            className="flex h-touch-target w-touch-target items-center justify-center"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>

        <div id="cartItems" className="flex-1 space-y-md overflow-y-auto p-md">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-md opacity-50 text-outline">
              <Icon name="shopping_basket" className="!text-[64px]" />
              <p className="font-body-lg">Cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-md rounded-lg border border-outline-variant bg-surface-container-lowest p-sm"
              >
                <div className="h-16 w-16 overflow-hidden rounded-lg bg-surface-container-low">
                  <div className="flex h-full w-full items-center justify-center">
                    <Icon name="inventory_2" className="text-outline-variant" />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="font-body-md text-on-surface">{item.name}</h4>
                  <p className="font-label-md text-label-md text-primary">
                    {formatRupiah(item.price * item.qty)}
                  </p>
                </div>
                <div className="flex items-center gap-sm rounded-lg bg-surface-container-high p-xs">
                  <button
                    onClick={() => onUpdateQty(item.id, -1)}
                    className="flex h-8 w-8 items-center justify-center font-bold text-primary"
                  >
                    -
                  </button>
                  <span className="w-4 text-center font-numpad text-sm">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => onUpdateQty(item.id, 1)}
                    className="flex h-8 w-8 items-center justify-center font-bold text-primary"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="space-y-md border-t border-outline-variant bg-surface-container-low p-lg">
          <div className="flex items-center justify-between">
            <span className="font-body-md text-on-surface-variant">
              Total Payment
            </span>
            <span className="font-headline-md text-headline-md font-bold text-primary">
              {formatRupiah(total)}
            </span>
          </div>
          <button
            onClick={onCheckout}
            disabled={cart.length === 0}
            className="w-full rounded-lg bg-primary py-md font-headline-sm text-on-primary transition-transform active:scale-[0.98] hover:bg-surface-tint disabled:cursor-not-allowed disabled:opacity-50"
          >
            Bayar
          </button>
        </div>
      </div>
    </div>
  );
}
