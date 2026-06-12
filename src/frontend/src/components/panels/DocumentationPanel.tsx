import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Sheet {
  id: string;
  number: string;
  name: string;
  scale: string;
  status: string;
}

const defaultSheets: Sheet[] = [
  {
    id: "s1",
    number: "A-101",
    name: "Floor Plans",
    scale: "1:100",
    status: "In Progress",
  },
  {
    id: "s2",
    number: "A-201",
    name: "Sections",
    scale: "1:100",
    status: "For Review",
  },
  {
    id: "s3",
    number: "A-301",
    name: "Elevations",
    scale: "1:100",
    status: "Approved",
  },
  {
    id: "s4",
    number: "A-401",
    name: "Details",
    scale: "1:20",
    status: "Draft",
  },
];

export function DocumentationPanel({ onClose }: { onClose: () => void }) {
  const [sheets, setSheets] = useState<Sheet[]>(defaultSheets);
  const [selectedSheets, setSelectedSheets] = useState<Set<string>>(new Set());
  const [paperSize, setPaperSize] = useState("A1");
  const [orientation, setOrientation] = useState("landscape");
  const [activeTab, setActiveTab] = useState("sheets");

  const addSheet = () => {
    const id = `s${Date.now()}`;
    setSheets((prev) => [
      ...prev,
      {
        id,
        number: `A-${prev.length + 101}`,
        name: "New Sheet",
        scale: "1:100",
        status: "Draft",
      },
    ]);
  };

  const deleteSheet = (id: string) =>
    setSheets((prev) => prev.filter((s) => s.id !== id));

  const updateSheet = (id: string, field: keyof Sheet, value: string) =>
    setSheets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );

  const toggleSheet = (id: string) =>
    setSelectedSheets((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  const exportPDF = () => {
    toast.success("Exporting PDF...");
    window.print();
  };

  const exportSVG = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#fff"/><text x="400" y="300" text-anchor="middle" font-size="24">Meridian House</text></svg>`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    a.download = "meridian_house.svg";
    a.click();
    toast.success("SVG exported");
  };

  const exportDXF = () => {
    const dxf =
      "0\nSECTION\n2\nHEADER\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n0\nENDSEC\n0\nEOF";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([dxf], { type: "text/plain" }));
    a.download = "meridian_house.dxf";
    a.click();
    toast.success("DXF exported");
  };

  return (
    <div
      className="flex flex-col h-full"
      style={{ background: "oklch(var(--card))" }}
    >
      {/* Panel header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-border min-h-[44px]">
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Documentation
        </span>
        <button
          type="button"
          data-ocid="documentation.close_button"
          onClick={onClose}
          className="p-2 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Close panel"
        >
          <X size={18} />
        </button>
      </div>

      {/* Mobile tab nav — large touch-friendly links */}
      <div className="flex sm:hidden border-b border-border">
        {[
          { key: "sheets", label: "Sheets" },
          { key: "print", label: "Print" },
          { key: "export", label: "Export" },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            data-ocid={`documentation.${t.key}.tab`}
            onClick={() => setActiveTab(t.key)}
            className={`flex-1 py-3 text-xs font-medium transition-colors min-h-[44px] ${
              activeTab === t.key
                ? "text-foreground border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="hidden sm:block"
        >
          <TabsList
            className="w-full grid grid-cols-3 h-9 m-2"
            style={{ width: "calc(100% - 16px)" }}
          >
            <TabsTrigger value="sheets" className="text-xs">
              Sheets
            </TabsTrigger>
            <TabsTrigger value="print" className="text-xs">
              Print
            </TabsTrigger>
            <TabsTrigger value="export" className="text-xs">
              Export
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sheets" className="p-2">
            <SheetsTab
              sheets={sheets}
              selectedSheets={selectedSheets}
              onToggleSheet={toggleSheet}
              onUpdateSheet={updateSheet}
              onDeleteSheet={deleteSheet}
              onAddSheet={addSheet}
            />
          </TabsContent>

          <TabsContent value="print" className="p-3 space-y-4">
            <PrintTab
              paperSize={paperSize}
              orientation={orientation}
              onSetPaperSize={setPaperSize}
              onSetOrientation={setOrientation}
              onExportPDF={exportPDF}
            />
          </TabsContent>

          <TabsContent value="export" className="p-3 space-y-3">
            <ExportTab
              onExportSVG={exportSVG}
              onExportDXF={exportDXF}
              onExportPDF={exportPDF}
            />
          </TabsContent>
        </Tabs>

        {/* Mobile content (no Tabs wrapper) */}
        <div className="sm:hidden">
          {activeTab === "sheets" && (
            <div className="p-3">
              <SheetsTab
                sheets={sheets}
                selectedSheets={selectedSheets}
                onToggleSheet={toggleSheet}
                onUpdateSheet={updateSheet}
                onDeleteSheet={deleteSheet}
                onAddSheet={addSheet}
              />
            </div>
          )}
          {activeTab === "print" && (
            <div className="p-3 space-y-4">
              <PrintTab
                paperSize={paperSize}
                orientation={orientation}
                onSetPaperSize={setPaperSize}
                onSetOrientation={setOrientation}
                onExportPDF={exportPDF}
              />
            </div>
          )}
          {activeTab === "export" && (
            <div className="p-3 space-y-3">
              <ExportTab
                onExportSVG={exportSVG}
                onExportDXF={exportDXF}
                onExportPDF={exportPDF}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SheetsTab({
  sheets,
  selectedSheets,
  onToggleSheet,
  onUpdateSheet,
  onDeleteSheet,
  onAddSheet,
}: {
  sheets: Sheet[];
  selectedSheets: Set<string>;
  onToggleSheet: (id: string) => void;
  onUpdateSheet: (id: string, field: keyof Sheet, value: string) => void;
  onDeleteSheet: (id: string) => void;
  onAddSheet: () => void;
}) {
  return (
    <>
      <div className="space-y-1 mb-3">
        {sheets.map((sheet, i) => (
          <div
            key={sheet.id}
            data-ocid={`sheets.item.${i + 1}`}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded hover:bg-secondary"
          >
            <div className="flex items-center gap-2 flex-1">
              <input
                type="checkbox"
                data-ocid={`sheets.checkbox.${i + 1}`}
                checked={selectedSheets.has(sheet.id)}
                onChange={() => onToggleSheet(sheet.id)}
                className="w-4 h-4 min-h-[44px] min-w-[44px]"
              />
              <input
                value={sheet.number}
                onChange={(e) =>
                  onUpdateSheet(sheet.id, "number", e.target.value)
                }
                className="min-h-[44px] text-xs rounded border border-border bg-secondary text-foreground px-2 outline-none focus:border-primary transition-colors w-20"
              />
              <input
                value={sheet.name}
                onChange={(e) =>
                  onUpdateSheet(sheet.id, "name", e.target.value)
                }
                className="min-h-[44px] text-xs rounded border border-border bg-secondary text-foreground px-2 outline-none focus:border-primary transition-colors flex-1"
              />
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-2">
              <span className="text-xs text-muted-foreground">
                {sheet.scale}
              </span>
              <button
                type="button"
                data-ocid={`sheets.delete_button.${i + 1}`}
                onClick={() => onDeleteSheet(sheet.id)}
                className="p-2 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Delete sheet"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <Button
        data-ocid="sheets.add_button"
        size="sm"
        variant="outline"
        onClick={onAddSheet}
        className="w-full min-h-[44px] text-xs"
      >
        <Plus size={14} className="mr-1" /> Add Sheet
      </Button>
    </>
  );
}

function PrintTab({
  paperSize,
  orientation,
  onSetPaperSize,
  onSetOrientation,
  onExportPDF,
}: {
  paperSize: string;
  orientation: string;
  onSetPaperSize: (v: string) => void;
  onSetOrientation: (v: string) => void;
  onExportPDF: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <div className="text-xs text-muted-foreground">Paper Size</div>
        <Select value={paperSize} onValueChange={onSetPaperSize}>
          <SelectTrigger
            className="min-h-[44px] text-xs"
            data-ocid="print.paper_size.select"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {["A0", "A1", "A2", "A3", "A4", "Letter", "Tabloid"].map((s) => (
              <SelectItem key={s} value={s} className="text-xs">
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-1.5">
        <div className="text-xs text-muted-foreground">Orientation</div>
        <Select value={orientation} onValueChange={onSetOrientation}>
          <SelectTrigger
            className="min-h-[44px] text-xs"
            data-ocid="print.orientation.select"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="landscape" className="text-xs">
              Landscape
            </SelectItem>
            <SelectItem value="portrait" className="text-xs">
              Portrait
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button
        data-ocid="print.export_button"
        size="sm"
        onClick={onExportPDF}
        className="w-full min-h-[44px] text-xs"
      >
        Export PDF
      </Button>
    </div>
  );
}

function ExportTab({
  onExportSVG,
  onExportDXF,
  onExportPDF,
}: {
  onExportSVG: () => void;
  onExportDXF: () => void;
  onExportPDF: () => void;
}) {
  return (
    <div className="space-y-3">
      <Button
        data-ocid="export.svg_button"
        size="sm"
        variant="outline"
        onClick={onExportSVG}
        className="w-full min-h-[44px] text-xs"
      >
        Export SVG
      </Button>
      <Button
        data-ocid="export.dxf_button"
        size="sm"
        variant="outline"
        onClick={onExportDXF}
        className="w-full min-h-[44px] text-xs"
      >
        Export DXF
      </Button>
      <Button
        data-ocid="export.pdf_button"
        size="sm"
        variant="outline"
        onClick={onExportPDF}
        className="w-full min-h-[44px] text-xs"
      >
        Export PDF
      </Button>
      <div className="pt-3 border-t border-border space-y-2">
        <div className="text-xs text-muted-foreground">Import</div>
        <label className="block">
          <span className="text-xs text-muted-foreground">
            Import OBJ/IFC file
          </span>
          <input
            data-ocid="export.upload_button"
            type="file"
            accept=".obj,.ifc"
            className="block mt-1 text-xs text-muted-foreground min-h-[44px]"
            onChange={(e) => {
              if (e.target.files?.[0])
                toast.success(`Imported: ${e.target.files[0].name}`);
            }}
          />
        </label>
      </div>
    </div>
  );
}
