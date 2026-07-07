import { Icon } from "./Icon.jsx";

export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-40 flex h-touch-target w-full items-center justify-between border-b border-outline-variant bg-surface px-lg">
      <div className="flex items-center gap-md">
        <Icon name="storefront" className="text-primary" />
        <h1 className="font-headline-md text-headline-md font-bold text-primary">
          Manajemen Produk
        </h1>
      </div>
      <button className="rounded-full p-xs transition-colors duration-100 hover:bg-surface-container-high active:scale-95">
        <Icon name="search" />
      </button>
    </header>
  );
}
