import { useState } from "react";
import { categories } from "../data.js";

export default function CategoryFilter({ active, onSelect }) {
  return (
    <div className="no-scrollbar flex gap-sm overflow-x-auto pb-xs">
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`category-chip whitespace-nowrap rounded-full px-lg py-xs font-label-md text-label-md transition-colors ${
              isActive
                ? "bg-primary-container text-on-primary-fixed"
                : "bg-surface-container-highest text-on-surface-variant hover:bg-surface-container-high"
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
