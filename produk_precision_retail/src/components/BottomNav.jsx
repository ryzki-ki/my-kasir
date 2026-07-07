import { Icon } from "./Icon.jsx";

export default function BottomNav() {
  const items = [
    { name: "point_of_sale", label: "Cashier", active: false },
    { name: "inventory_2", label: "Products", active: true, filled: true },
    { name: "history", label: "History", active: false },
  ];

  return (
    <nav className="fixed bottom-0 left-0 z-50 flex h-20 w-full items-center justify-around border-t border-outline-variant bg-surface-container px-md shadow-lg">
      {items.map((item) => (
        <a
          key={item.name}
          href="#"
          className={`flex flex-col items-center justify-center rounded-full px-md py-xs transition-all duration-200 active:scale-90 hover:bg-surface-container-highest ${
            item.active
              ? "bg-secondary-container text-on-secondary-container"
              : "text-on-surface-variant"
          }`}
        >
          <Icon name={item.name} filled={item.filled} />
          <span className="font-label-md text-label-md">{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
