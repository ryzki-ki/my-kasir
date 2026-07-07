import { useParams, useNavigate } from "react-router-dom";
import { Icon } from "../components/Icon.jsx";
import { useTransactions } from "../transactions/TransactionsContext.jsx";
import { formatRupiah } from "../data.js";

function formatDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Receipt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { transactions } = useTransactions();
  const txn = transactions.find((t) => t.id === id);

  if (!txn) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-md text-outline">
        <Icon name="error" className="!text-[64px]" />
        <p className="font-body-lg">Struk tidak ditemukan</p>
        <button
          onClick={() => navigate("/history")}
          className="rounded-lg bg-primary px-lg py-sm font-label-md text-label-md text-on-primary"
        >
          Kembali
        </button>
      </div>
    );
  }

  const cash = txn.cash || txn.total;
  const change = txn.change ?? Math.max(0, cash - txn.total);

  return (
    <div className="flex min-h-screen flex-col bg-surface text-on-surface">
      {/* Header */}
      <header className="docked full-width top-0 z-10 flex h-touch-target w-full items-center justify-between border-b border-outline-variant bg-surface px-lg">
        <div className="flex items-center gap-sm">
          <Icon name="storefront" className="text-headline-md text-primary" />
          <h1 className="font-headline-md text-headline-md font-bold text-primary">
            Precision Retail
          </h1>
        </div>
        <button
          onClick={() => navigate("/history")}
          className="rounded-full p-xs transition-colors duration-100 hover:bg-surface-container-high active:scale-95"
        >
          <Icon name="close" />
        </button>
      </header>

      <main className="flex flex-grow items-center justify-center p-md sm:p-lg">
        <div className="w-full max-w-[480px]">
          {/* Receipt Card */}
          <div className="receipt-paper rounded-lg border border-outline-variant p-lg" id="receipt-print">
            {/* Store Info */}
            <div className="mb-md space-y-xs text-center">
              <div className="mb-sm flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                  <Icon name="storefront" filled className="!text-3xl text-on-primary" />
                </div>
              </div>
              <h2 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                Precision Retail
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Jl. Sudirman No. 123, Jakarta Pusat
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                +62 21 5550 1234
              </p>
              <div className="pt-sm">
                <span className="rounded-full bg-surface-container-high px-md py-xs font-label-md text-label-md text-primary">
                  {txn.id}
                </span>
              </div>
            </div>

            <div className="dashed-line" />

            {/* Items */}
            <div className="space-y-md py-sm">
              <div className="flex justify-between font-label-md text-label-md uppercase tracking-wider text-on-surface-variant">
                <span>Item</span>
                <span>Total</span>
              </div>
              <div className="space-y-sm">
                {txn.items.map((item, idx) => (
                  <div key={idx} className="flex items-start justify-between">
                    <div className="flex-grow">
                      <p className="font-body-md font-semibold text-on-surface">
                        {item.name}
                      </p>
                      <p className="font-label-md text-label-md text-on-surface-variant">
                        {item.qty}x {formatRupiah(item.price / item.qty)}
                      </p>
                    </div>
                    <span className="font-label-md font-bold text-on-surface">
                      {formatRupiah(item.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="dashed-line" />

            {/* Summary */}
            <div className="space-y-sm pb-md pt-sm">
              <div className="flex items-center justify-between">
                <span className="font-body-md text-on-surface-variant">Total</span>
                <span className="font-headline-sm font-bold text-primary">
                  {formatRupiah(txn.total)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body-md text-on-surface-variant">Tunai</span>
                <span className="font-body-md text-on-surface">
                  {formatRupiah(cash)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body-md text-on-surface-variant">Kembalian</span>
                <span className="font-body-md font-bold text-secondary">
                  {formatRupiah(change)}
                </span>
              </div>
            </div>

            {/* Barcode + Footer */}
            <div className="flex flex-col items-center justify-center pb-xs pt-md">
              <div className="mb-sm flex h-12 w-full items-center justify-center gap-1 overflow-hidden opacity-20 select-none">
                {[4, 8, 2, 4, 12, 4, 8, 4, 8, 4, 2, 12, 4, 4, 8].map((w, i) => (
                  <div
                    key={i}
                    className="h-12 bg-on-surface"
                    style={{ width: `${w}px` }}
                  />
                ))}
              </div>
              <p className="font-label-md text-label-md text-on-surface-variant">
                Terima Kasih Atas Kunjungan Anda
              </p>
              <p className="mt-xs font-label-md text-label-md text-outline-variant">
                {formatDateTime(txn.date)}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-xl flex flex-col gap-md">
            <button
              onClick={() => navigate("/history")}
              className="flex h-touch-target items-center justify-center gap-sm rounded-xl bg-primary font-headline-sm text-headline-sm text-on-primary shadow-lg transition-all hover:brightness-110 active:scale-95"
            >
              <span>Selesai</span>
              <Icon name="check_circle" />
            </button>
            <button
              onClick={() => window.print()}
              className="flex h-touch-target items-center justify-center gap-sm rounded-xl border-2 border-primary bg-transparent font-headline-sm text-headline-sm text-primary transition-all hover:bg-primary-container/10 active:scale-95"
            >
              <Icon name="print" />
              <span>Cetak Struk</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
