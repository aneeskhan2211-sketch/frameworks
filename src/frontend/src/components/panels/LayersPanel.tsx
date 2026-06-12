import { Eye, EyeOff, Lock, Plus, Trash2, Unlock, X } from "lucide-react";
import { useState } from "react";
import { useStore } from "../../store/useStore";

export function LayersPanel() {
  const layers = useStore((s) => s.layers);
  const elements = useStore((s) => s.elements);
  const updateLayer = useStore((s) => s.updateLayer);
  const togglePanel = useStore((s) => s.togglePanel);

  const [newLayerName, setNewLayerName] = useState("");

  const countByLayer = (name: string) =>
    elements.filter((e) => e.layer === name).length;

  function addLayer() {
    if (!newLayerName.trim()) return;
    // Layers are managed in store; this is a UI placeholder
    setNewLayerName("");
  }

  return (
    <div
      className="h-full flex flex-col"
      style={{ background: "oklch(var(--card))" }}
    >
      {/* Panel header with title and close button */}
      <div className="px-3 py-2.5 border-b border-border flex items-center justify-between min-h-[44px]">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Layers
        </span>
        <button
          type="button"
          data-ocid="layers.close_button"
          onClick={() => togglePanel("layers")}
          className="p-2 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Close panel"
        >
          <X size={18} />
        </button>
      </div>

      {/* Add layer input */}
      <div className="px-3 py-2 border-b border-border">
        <div className="flex items-center gap-2">
          <input
            data-ocid="layers.new_input"
            value={newLayerName}
            onChange={(e) => setNewLayerName(e.target.value)}
            placeholder="New layer name..."
            className="flex-1 min-h-[44px] text-xs rounded border border-border bg-secondary text-foreground px-3 outline-none focus:border-primary transition-colors"
          />
          <button
            type="button"
            data-ocid="layers.add_button"
            onClick={addLayer}
            className="p-2.5 rounded text-primary hover:bg-primary/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            aria-label="Add layer"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>

      {/* Layer list */}
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {layers.map((layer, i) => (
          <div
            key={layer.id}
            data-ocid={`layers.item.${i + 1}`}
            className="flex items-center gap-3 px-3 py-2.5 rounded hover:bg-secondary min-h-[44px]"
          >
            <div
              className="w-4 h-4 rounded-full flex-shrink-0"
              style={{ background: layer.color }}
            />
            <span className="flex-1 text-sm sm:text-xs text-foreground truncate">
              {layer.name}
            </span>
            <span className="text-xs text-muted-foreground">
              {countByLayer(layer.name)}
            </span>
            <button
              type="button"
              data-ocid={`layers.visibility.toggle.${i + 1}`}
              onClick={() => updateLayer(layer.id, { visible: !layer.visible })}
              className="p-2 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={layer.visible ? "Hide layer" : "Show layer"}
            >
              {layer.visible ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
            <button
              type="button"
              data-ocid={`layers.lock.toggle.${i + 1}`}
              onClick={() => updateLayer(layer.id, { locked: !layer.locked })}
              className="p-2 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={layer.locked ? "Unlock layer" : "Lock layer"}
            >
              {layer.locked ? <Lock size={18} /> : <Unlock size={18} />}
            </button>
            <button
              type="button"
              data-ocid={`layers.delete_button.${i + 1}`}
              className="p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Delete layer"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
