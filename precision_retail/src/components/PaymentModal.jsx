import { useEffect, useState } from "react";
import { Icon } from "./Icon.jsx";
import { formatRupiah } from "../data.js";

export default function PaymentModal({ open, total, cash, setCash, onClose, onConfirm }) {
  const change = (parseInt(cash, 10) || 0) - total;
  const valid = change >= 0 && parseInt(cash, 10) > 0;

  useEffect(() => {
    if (!open) setCash("");
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-lg backdrop-blur-md ${
        open ? "flex" : "hidden"
      }`}
      onClick={onClose}
    >
      <div
        className="flex w-full max-w-sm flex-col overflow-hidden rounded-xl bg-surface-container-lowest shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-md p-lg">
          <div className="flex items-center justify-between">
            <h3 className="font-headline-sm text-headline-sm">Checkout</h3>
            <button className="text-outline" onClick={onClose}>
              <Icon name="close" />
            </button>
          </div>

          <div className="space-y-xs">
            <label className="font-label-md text-label-md text-on-surface-variant">
              Total Tagihan
            </label>
            <div className="font-price-display text-price-display text-primary">
              {formatRupiah(total)}
            </div>
          </div>

          <div className="space-y-xs">
            <label className="font-label-md text-label-md text-on-surface-variant">
              Uang Bayar (Rp)
            </label>
            <input
              type="number"
              value={cash}
              onChange={(e) => setCash(e.target.value)}
              placeholder="0"
              className="w-full rounded-lg border-2 border-outline-variant bg-surface-container-low p-md font-numpad text-numpad outline-none transition-all focus:border-primary"
            />
          </div>

          <div className="flex items-center justify-between rounded-lg bg-secondary-container/30 p-md">
            <span className="font-body-md text-secondary">Kembalian</span>
            <span className="font-headline-md text-headline-md font-bold text-secondary">
              {formatRupiah(Math.max(0, change))}
            </span>
          </div>

          {parseInt(cash, 10) > 0 && change < 0 && (
            <div className="text-center font-body-sm text-error">
              Uang tidak mencukupi
            </div>
          )}

          <button
            onClick={onConfirm}
            disabled={!valid}
            className={`w-full rounded-xl bg-primary py-lg font-headline-sm text-on-primary transition-transform hover:bg-surface-tint ${
              valid ? "active:scale-[0.98]" : "cursor-not-allowed opacity-50"
            }`}
          >
            Konfirmasi Pembayaran
          </button>
        </div>
      </div>
    </div>
  );
}
