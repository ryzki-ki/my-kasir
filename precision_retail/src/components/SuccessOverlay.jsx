import { Icon } from "./Icon.jsx";

export default function SuccessOverlay({ open, onReset }) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-primary text-on-primary transition-opacity duration-500 ${
        open ? "flex opacity-100" : "hidden opacity-0"
      }`}
    >
      <Icon name="check_circle" className="mb-lg !text-[120px]" />
      <h2 className="mb-sm font-headline-lg text-headline-lg">Transaksi Berhasil</h2>
      <p className="mb-xl font-body-lg text-body-lg opacity-80">
        Struk sedang dicetak...
      </p>
      <button
        onClick={onReset}
        className="rounded-full bg-white px-xl py-md font-bold text-primary"
      >
        Kembali ke Kasir
      </button>
    </div>
  );
}
