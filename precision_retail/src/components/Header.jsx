import { Icon } from "./Icon.jsx";

export default function Header({ title = "Precision Retail" }) {
  return (
    <header className="docked full-width top-0 z-40 flex h-touch-target w-full items-center border-b border-outline-variant bg-surface px-lg">
      <div className="flex items-center gap-md">
        <Icon name="storefront" className="text-primary" />
        <h1 className="font-headline-md text-headline-md font-bold text-primary">
          {title}
        </h1>
      </div>
    </header>
  );
}
