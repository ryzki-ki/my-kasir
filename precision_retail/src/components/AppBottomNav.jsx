import { NavLink } from "react-router-dom";
import { Icon } from "./Icon.jsx";

const items = [
  { to: "/", name: "point_of_sale", label: "Cashier", filled: true },
  { to: "/products", name: "inventory_2", label: "Products", filled: true },
  { to: "/history", name: "history", label: "History", filled: true },
];

export default function AppBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 z-50 flex h-20 w-full items-center justify-around border-t border-outline-variant bg-surface-container px-md shadow-lg">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center rounded-full px-md py-xs transition-all active:scale-90 duration-200 hover:bg-surface-container-highest ${
              isActive
                ? "bg-secondary-container text-on-secondary-container"
                : "text-on-surface-variant"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <Icon name={item.name} filled={isActive || item.filled} />
              <span className="font-label-md text-label-md">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
