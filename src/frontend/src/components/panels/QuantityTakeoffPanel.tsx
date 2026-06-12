import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronDown, ChevronRight, FileSpreadsheet, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  calculateArea,
  calculatePerimeter,
  calculateTotalCost,
  calculateVolume,
  formatINR,
} from "../../lib/measurements";
import { useStore } from "../../store/useStore";

type DisciplineFilter = "All" | "Architecture" | "Structure" | "MEP";

interface QTORow {
  type: string;
  discipline: string;
  count: number;
  area: number;
  volume: number;
  weight: number;
  length: number;
  width: number;
  height: number;
  unitPrice: number;
  totalCost: number;
  perimeter: number;
}

export function QuantityTakeoffPanel() {
  const showQuantityTakeoff = useStore((s) => s.showQuantityTakeoff);
  const togglePanel = useStore((s) => s.togglePanel);
  const elements = useStore((s) => s.elements);

  const [filter, setFilter] = useState<DisciplineFilter>("All");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [overrides, setOverrides] = useState<
    Record<
      string,
      {
        length: string;
        width: string;
        height: string;
        quantity: string;
        unitPrice: string;
      }
    >
  >({});

  const getOverride = useMemo(
    () => (type: string) =>
      overrides[type] ?? {
        length: "",
        width: "",
        height: "",
        quantity: "",
        unitPrice: "",
      },
    [overrides],
  );

  // Group elements by type
  const grouped = useMemo(() => {
    const map = new Map<string, QTORow>();
    for (const el of elements) {
      const existing = map.get(el.type);
      const w = el.dimensions.width ?? 1;
      const h = el.dimensions.height ?? 1;
      const l = el.dimensions.length ?? 1;
      const baseArea = el.dimensions.area ?? calculateArea(w, l);
      const baseVolume = el.dimensions.volume ?? calculateVolume(w, h, l);
      const weight = baseVolume * 2.4; // concrete density t/m³

      if (existing) {
        existing.count += 1;
        existing.area += baseArea;
        existing.volume += baseVolume;
        existing.weight += weight;
      } else {
        map.set(el.type, {
          type: el.type,
          discipline: el.discipline,
          count: 1,
          area: baseArea,
          volume: baseVolume,
          weight,
          length: l,
          width: w,
          height: h,
          unitPrice: 0,
          totalCost: 0,
          perimeter: calculatePerimeter(l, w),
        });
      }
    }
    return map;
  }, [elements]);

  const rows = useMemo(() => {
    return Array.from(grouped.values()).filter(
      (r) => filter === "All" || r.discipline === filter,
    );
  }, [grouped, filter]);

  const grandTotal = useMemo(() => {
    return rows.reduce((sum, row) => {
      const o = getOverride(row.type);
      const qty = Number(o.quantity) || row.count;
      const price = Number(o.unitPrice) || 0;
      return sum + calculateTotalCost(price, qty);
    }, 0);
  }, [rows, getOverride]);

  function exportCSV() {
    const header =
      "Type,Discipline,Count,Length (m),Width (m),Height (m),Area (m²),Volume (m³),Perimeter (m),Est. Weight (t),Unit Price (Rs),Total Cost (Rs)\n";
    const body = rows
      .map((r) => {
        const o = getOverride(r.type);
        const len = Number(o.length) || r.length;
        const wid = Number(o.width) || r.width;
        const hei = Number(o.height) || r.height;
        const qty = Number(o.quantity) || r.count;
        const price = Number(o.unitPrice) || 0;
        const area = calculateArea(len, wid);
        const volume = calculateVolume(len, wid, hei);
        const perimeter = calculatePerimeter(len, wid);
        const total = calculateTotalCost(price, qty);
        return `${r.type},${r.discipline},${qty},${len.toFixed(2)},${wid.toFixed(2)},${hei.toFixed(2)},${area.toFixed(2)},${volume.toFixed(2)},${perimeter.toFixed(2)},${r.weight.toFixed(2)},${price.toFixed(2)},${total.toFixed(2)}`;
      })
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "FrameWorks_QTO.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!showQuantityTakeoff) return null;

  const DISCIPLINES: DisciplineFilter[] = [
    "All",
    "Architecture",
    "Structure",
    "MEP",
  ];

  return (
    <div
      data-ocid="qto_panel.panel"
      className="fixed right-0 top-0 h-full z-50 flex flex-col"
      style={{
        width: 400,
        background: "#1A1F26",
        borderLeft: "1px solid #3A424D",
        boxShadow: "-4px 0 24px rgba(0,0,0,0.4)",
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 flex-shrink-0"
        style={{ borderBottom: "1px solid #3A424D" }}
      >
        <div className="flex items-center gap-2">
          <FileSpreadsheet size={14} className="text-blue-400" />
          <span className="text-xs font-semibold text-foreground">
            Quantity Takeoff
          </span>
        </div>
        <button
          type="button"
          data-ocid="qto_panel.close_button"
          onClick={() => togglePanel("quantityTakeoff")}
          className="p-1 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
        >
          <X size={13} />
        </button>
      </div>

      {/* Discipline filter tabs */}
      <div
        className="flex flex-shrink-0"
        style={{ borderBottom: "1px solid #3A424D" }}
      >
        {DISCIPLINES.map((d) => (
          <button
            type="button"
            key={d}
            data-ocid={`qto_panel.${d.toLowerCase()}_filter.tab`}
            onClick={() => setFilter(d)}
            className={`flex-1 py-1.5 text-[10px] font-medium transition-colors ${
              filter === d
                ? "text-foreground border-b-2 border-b-blue-400"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* Table header */}
        <div
          className="grid flex-shrink-0 px-3 py-1.5"
          style={{
            gridTemplateColumns: "2fr 1fr 1.2fr 1.2fr 1.2fr",
            borderBottom: "1px solid #3A424D",
            background: "#141820",
          }}
        >
          {["Type", "Count", "Area m²", "Vol m³", "Weight t"].map((h) => (
            <span
              key={h}
              className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wide"
            >
              {h}
            </span>
          ))}
        </div>

        {elements.length === 0 ? (
          <div
            data-ocid="qto_panel.empty_state"
            className="flex flex-col items-center justify-center flex-1 gap-3 text-center px-6"
          >
            <FileSpreadsheet size={32} className="text-muted-foreground/30" />
            <p className="text-xs text-muted-foreground">
              Place elements to see quantities
            </p>
            <p className="text-[10px] text-muted-foreground/50">
              Use the modeling tools to add walls, slabs, columns and more.
            </p>
          </div>
        ) : rows.length === 0 ? (
          <div className="flex items-center justify-center flex-1">
            <p className="text-[10px] text-muted-foreground">
              No {filter} elements found.
            </p>
          </div>
        ) : (
          <ScrollArea className="flex-1">
            <div className="divide-y" style={{ borderColor: "#2A303A" }}>
              {rows.map((row, i) => {
                const o = getOverride(row.type);
                const len = Number(o.length) || row.length;
                const wid = Number(o.width) || row.width;
                const hei = Number(o.height) || row.height;
                const qty = Number(o.quantity) || row.count;
                const price = Number(o.unitPrice) || 0;
                const area = calculateArea(len, wid);
                const volume = calculateVolume(len, wid, hei);
                const perimeter = calculatePerimeter(len, wid);
                const total = calculateTotalCost(price, qty);
                const isOpen = expanded.has(row.type);

                return (
                  <div key={row.type} data-ocid={`qto_panel.item.${i + 1}`}>
                    {/* Summary row */}
                    <button
                      type="button"
                      onClick={() =>
                        setExpanded((prev) => {
                          const next = new Set(prev);
                          if (next.has(row.type)) next.delete(row.type);
                          else next.add(row.type);
                          return next;
                        })
                      }
                      className="w-full grid px-3 py-2 hover:bg-white/5 transition-colors text-left"
                      style={{
                        gridTemplateColumns: "2fr 1fr 1.2fr 1.2fr 1.2fr",
                      }}
                    >
                      <span className="flex items-center gap-1 text-[11px] text-foreground font-medium truncate">
                        {isOpen ? (
                          <ChevronDown
                            size={12}
                            className="text-muted-foreground"
                          />
                        ) : (
                          <ChevronRight
                            size={12}
                            className="text-muted-foreground"
                          />
                        )}
                        {row.type}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {qty}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {area.toFixed(1)}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {volume.toFixed(2)}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {row.weight.toFixed(2)}
                      </span>
                    </button>

                    {/* Expanded detail inputs */}
                    {isOpen && (
                      <div
                        className="px-3 pb-3 pt-1 space-y-2"
                        style={{
                          background: "#141820",
                          borderTop: "1px solid #2A303A",
                        }}
                      >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {/* Length */}
                          <label className="flex flex-col gap-0.5">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
                              Length (m)
                            </span>
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              data-ocid={`qto_panel.length_input.${i + 1}`}
                              value={o.length}
                              onChange={(e) =>
                                setOverrides((prev) => ({
                                  ...prev,
                                  [row.type]: { ...o, length: e.target.value },
                                }))
                              }
                              className="w-full px-2 py-1 rounded text-[11px] bg-input text-foreground border border-border focus:outline-none focus:ring-1 focus:ring-primary"
                              placeholder={row.length.toFixed(2)}
                            />
                          </label>

                          {/* Width */}
                          <label className="flex flex-col gap-0.5">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
                              Width (m)
                            </span>
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              data-ocid={`qto_panel.width_input.${i + 1}`}
                              value={o.width}
                              onChange={(e) =>
                                setOverrides((prev) => ({
                                  ...prev,
                                  [row.type]: { ...o, width: e.target.value },
                                }))
                              }
                              className="w-full px-2 py-1 rounded text-[11px] bg-input text-foreground border border-border focus:outline-none focus:ring-1 focus:ring-primary"
                              placeholder={row.width.toFixed(2)}
                            />
                          </label>

                          {/* Height */}
                          <label className="flex flex-col gap-0.5">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
                              Height (m)
                            </span>
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              data-ocid={`qto_panel.height_input.${i + 1}`}
                              value={o.height}
                              onChange={(e) =>
                                setOverrides((prev) => ({
                                  ...prev,
                                  [row.type]: { ...o, height: e.target.value },
                                }))
                              }
                              className="w-full px-2 py-1 rounded text-[11px] bg-input text-foreground border border-border focus:outline-none focus:ring-1 focus:ring-primary"
                              placeholder={row.height.toFixed(2)}
                            />
                          </label>

                          {/* Quantity */}
                          <label className="flex flex-col gap-0.5">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
                              Quantity
                            </span>
                            <input
                              type="number"
                              step="1"
                              min="0"
                              data-ocid={`qto_panel.quantity_input.${i + 1}`}
                              value={o.quantity}
                              onChange={(e) =>
                                setOverrides((prev) => ({
                                  ...prev,
                                  [row.type]: {
                                    ...o,
                                    quantity: e.target.value,
                                  },
                                }))
                              }
                              className="w-full px-2 py-1 rounded text-[11px] bg-input text-foreground border border-border focus:outline-none focus:ring-1 focus:ring-primary"
                              placeholder={String(row.count)}
                            />
                          </label>

                          {/* Unit Price */}
                          <label className="flex flex-col gap-0.5">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
                              Unit Price (Rs)
                            </span>
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              data-ocid={`qto_panel.unit_price_input.${i + 1}`}
                              value={o.unitPrice}
                              onChange={(e) =>
                                setOverrides((prev) => ({
                                  ...prev,
                                  [row.type]: {
                                    ...o,
                                    unitPrice: e.target.value,
                                  },
                                }))
                              }
                              className="w-full px-2 py-1 rounded text-[11px] bg-input text-foreground border border-border focus:outline-none focus:ring-1 focus:ring-primary"
                              placeholder="0.00"
                            />
                          </label>

                          {/* Calculated Area */}
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
                              Area (m²)
                            </span>
                            <div className="w-full px-2 py-1 rounded text-[11px] bg-muted text-muted-foreground border border-border">
                              {area.toFixed(2)}
                            </div>
                          </div>

                          {/* Calculated Volume */}
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
                              Volume (m³)
                            </span>
                            <div className="w-full px-2 py-1 rounded text-[11px] bg-muted text-muted-foreground border border-border">
                              {volume.toFixed(2)}
                            </div>
                          </div>

                          {/* Calculated Perimeter */}
                          <div className="flex flex-col gap-0.5">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
                              Perimeter (m)
                            </span>
                            <div className="w-full px-2 py-1 rounded text-[11px] bg-muted text-muted-foreground border border-border">
                              {perimeter.toFixed(2)}
                            </div>
                          </div>

                          {/* Calculated Total Cost */}
                          <div className="flex flex-col gap-0.5 md:col-span-2">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wide">
                              Total Cost
                            </span>
                            <div className="w-full px-2 py-1 rounded text-[11px] font-semibold bg-muted text-foreground border border-border">
                              {formatINR(total)}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollArea>
        )}
      </div>

      {/* Sticky footer with grand total */}
      <div
        className="flex flex-col gap-1.5 px-4 py-2 flex-shrink-0"
        style={{ borderTop: "1px solid #3A424D", background: "#141820" }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground">
            {elements.length} element{elements.length !== 1 ? "s" : ""} total
          </span>
          <button
            type="button"
            data-ocid="qto_panel.export_csv.button"
            onClick={exportCSV}
            disabled={elements.length === 0}
            className="flex items-center gap-1.5 px-3 py-1 rounded text-[10px] font-medium transition-colors"
            style={{
              background: elements.length === 0 ? "#374151" : "#2F7DFF",
              color: elements.length === 0 ? "#9CA3AF" : "#fff",
            }}
          >
            <FileSpreadsheet size={10} />
            Export CSV
          </button>
        </div>
        <div
          className="flex items-center justify-between pt-1"
          style={{ borderTop: "1px solid #2A303A" }}
        >
          <span className="text-[10px] text-muted-foreground uppercase tracking-wide">
            Grand Total
          </span>
          <span className="text-sm font-bold text-foreground">
            {formatINR(grandTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}
