import { Palette, Search, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "../../store/useStore";

const MATERIALS = [
  {
    id: "concrete",
    name: "Concrete",
    color: "#8a8a8a",
    roughness: 0.9,
    metalness: 0,
    description: "Cast-in-place concrete",
  },
  {
    id: "steel",
    name: "Steel",
    color: "#5a6570",
    roughness: 0.3,
    metalness: 0.9,
    description: "Structural steel",
  },
  {
    id: "glass",
    name: "Glass",
    color: "#a8d8ea",
    roughness: 0.05,
    metalness: 0.1,
    description: "Clear glazing",
  },
  {
    id: "brick",
    name: "Brick",
    color: "#c47a4a",
    roughness: 0.85,
    metalness: 0,
    description: "Clay masonry",
  },
  {
    id: "wood",
    name: "Wood",
    color: "#b5813c",
    roughness: 0.8,
    metalness: 0,
    description: "Structural timber",
  },
  {
    id: "aluminum",
    name: "Aluminum",
    color: "#b8c0c8",
    roughness: 0.2,
    metalness: 0.8,
    description: "Extruded aluminum",
  },
  {
    id: "gypsum",
    name: "Gypsum Board",
    color: "#e8e4dc",
    roughness: 0.95,
    metalness: 0,
    description: "Drywall / plasterboard",
  },
  {
    id: "insulation",
    name: "Insulation",
    color: "#f0c060",
    roughness: 1.0,
    metalness: 0,
    description: "Mineral wool / foam",
  },
];

export function MaterialLibraryPanel() {
  const showMaterialLibrary = useStore((s) => s.showMaterialLibrary);
  const togglePanel = useStore((s) => s.togglePanel);
  const selectedElementIds = useStore((s) => s.selectedElementIds);
  const updateElement = useStore((s) => s.updateElement);

  const [search, setSearch] = useState("");

  if (!showMaterialLibrary) return null;

  const filtered = MATERIALS.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.description.toLowerCase().includes(search.toLowerCase()),
  );

  function applyMaterial(mat: (typeof MATERIALS)[0]) {
    for (const id of selectedElementIds) {
      updateElement(id, {
        material: {
          color: mat.color,
          roughness: mat.roughness,
          metalness: mat.metalness,
          opacity: 1,
        },
      });
    }
  }

  return (
    <div
      data-ocid="material_library.panel"
      className="flex flex-col h-full w-full sm:w-[300px]"
      style={{
        background: "oklch(var(--card))",
        borderLeft: "1px solid oklch(var(--border))",
        flexShrink: 0,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2.5 flex-shrink-0 min-h-[44px] border-b border-border">
        <div className="flex items-center gap-2">
          <Palette size={16} className="text-primary" />
          <span className="text-xs font-semibold text-foreground">
            Material Library
          </span>
        </div>
        <button
          type="button"
          data-ocid="material_library.close_button"
          onClick={() => togglePanel("materialLibrary")}
          className="p-2 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Close panel"
        >
          <X size={18} />
        </button>
      </div>

      {/* Search */}
      <div className="px-3 py-2 border-b border-border">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            data-ocid="material_library.search_input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search materials..."
            className="w-full min-h-[44px] text-xs rounded border border-border bg-secondary text-foreground pl-9 pr-3 outline-none focus:border-primary transition-colors"
          />
        </div>
      </div>

      {/* Material grid */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="grid grid-cols-2 sm:grid-cols-1 gap-2">
          {filtered.map((mat, i) => (
            <button
              key={mat.id}
              type="button"
              data-ocid={`material_library.item.${i + 1}`}
              onClick={() => applyMaterial(mat)}
              disabled={selectedElementIds.size === 0}
              className="flex flex-col items-center gap-2 p-3 rounded text-center transition-colors hover:bg-secondary disabled:opacity-40 disabled:cursor-not-allowed border border-border min-h-[80px] touch-manipulation"
            >
              <div
                className="w-8 h-8 rounded flex-shrink-0"
                style={{
                  background: mat.color,
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              />
              <div className="min-w-0">
                <div className="text-xs font-medium text-foreground truncate">
                  {mat.name}
                </div>
                <div className="text-[10px] text-muted-foreground truncate">
                  {mat.description}
                </div>
              </div>
              {mat.metalness > 0 && (
                <span className="text-[9px] text-yellow-400/70">metal</span>
              )}
            </button>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-8 text-xs text-muted-foreground">
            No materials match your search.
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-3 py-2.5 flex-shrink-0 border-t border-border">
        {selectedElementIds.size === 0 ? (
          <p className="text-[10px] text-muted-foreground">
            Select elements in the viewport first
          </p>
        ) : (
          <p className="text-[10px] text-muted-foreground">
            {selectedElementIds.size} element
            {selectedElementIds.size !== 1 ? "s" : ""} selected — tap a material
            to apply
          </p>
        )}
      </div>
    </div>
  );
}
