import React from "react";

export default function CategoryFilterBar({ categories, filterCat, setFilterCat }) {
  return (
    <div className="px-5 flex gap-2 mb-3 overflow-x-auto">
      <button
        onClick={() => setFilterCat("all")}
        className="px-3 py-1.5 rounded-lg text-xs whitespace-nowrap"
        style={{ background: filterCat === "all" ? "#3FB68B22" : "rgba(255,255,255,0.04)", color: filterCat === "all" ? "#3FB68B" : "#B9C2D0" }}
      >
        همه
      </button>
      {categories.map((meta) => (
        <button
          key={meta.id}
          onClick={() => setFilterCat(meta.id)}
          className="px-3 py-1.5 rounded-lg text-xs whitespace-nowrap"
          style={{ background: filterCat === meta.id ? `${meta.color}22` : "rgba(255,255,255,0.04)", color: filterCat === meta.id ? meta.color : "#B9C2D0" }}
        >
          {meta.icon} {meta.label}
        </button>
      ))}
    </div>
  );
}
