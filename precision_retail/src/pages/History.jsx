import { useNavigate } from "react-router-dom";
import { Icon } from "../components/Icon.jsx";
import Header from "../components/Header.jsx";
import { useTransactions } from "../transactions/TransactionsContext.jsx";
import { formatRupiah } from "../data.js";

function groupLabel(iso) {
  const d = new Date(iso);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  const sameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  if (sameDay(d, today)) return "HARI INI";
  if (sameDay(d, yesterday)) return "KEMARIN";
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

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

export default function History() {
  const { transactions } = useTransactions();
  const navigate = useNavigate();

  const groups = [];
  transactions.forEach((txn) => {
    const label = groupLabel(txn.date);
    const last = groups[groups.length - 1];
    if (last && last.label === label) {
      last.items.push(txn);
    } else {
      groups.push({ label, items: [txn] });
    }
  });

  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-background text-on-background">
      <Header title="Riwayat Transaksi" />

      <main className="flex-1 overflow-y-auto px-md py-lg pb-32">
        <div className="mx-auto max-w-xl space-y-md">
          {transactions.length === 0 && (
            <div className="flex flex-col items-center justify-center gap-md py-xl text-outline opacity-50">
              <Icon name="history" className="!text-[64px]" />
              <p className="font-body-lg">Belum ada riwayat transaksi</p>
            </div>
          )}

          {groups.map((group) => (
            <div key={group.label} className="space-y-md">
              <div className="flex items-center gap-md py-sm">
                <span className="rounded bg-surface-container px-sm py-xs font-label-md text-label-md text-on-surface-variant">
                  {group.label}
                </span>
                <div className="h-[1px] flex-1 bg-outline-variant" />
              </div>

              {group.items.map((txn) => (
                <button
                  key={txn.id}
                  onClick={() => navigate(`/receipt/${txn.id}`)}
                  className="flex w-full flex-col gap-xs rounded-xl border border-outline-variant bg-surface-container-lowest p-md text-left shadow-sm transition-all duration-200 hover:bg-surface-container-low active:scale-95"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-label-md text-label-md text-on-surface-variant">
                        {txn.id}
                      </p>
                      <p className="font-body-md font-semibold text-body-md">
                        {formatRupiah(txn.total)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded bg-secondary-container/20 px-sm py-xs text-[12px] font-bold text-secondary">
                      <Icon name="check_circle" filled className="!text-[14px]" />
                      SUCCESS
                    </div>
                  </div>
                  <div className="mt-sm flex items-center justify-between">
                    <span className="flex items-center gap-1 text-body-sm text-on-surface-variant">
                      <Icon name="calendar_today" className="!text-[16px]" />
                      {formatDateTime(txn.date)}
                    </span>
                    <Icon name="chevron_right" className="text-outline" />
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
