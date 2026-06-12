import { Toaster } from "@/components/ui/sonner";
import { Box, Cloud, Menu, Save } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useStore } from "../../store/useStore";
import { ClashDetectionPanel } from "../panels/ClashDetectionPanel";
import { CostEstimator } from "../panels/CostEstimator";
import { DocumentationPanel } from "../panels/DocumentationPanel";
import { LayersPanel } from "../panels/LayersPanel";
import { ProjectBrowser } from "../panels/ProjectBrowser";
import { PropertiesPanel } from "../panels/PropertiesPanel";
import { QuantityTakeoffPanel } from "../panels/QuantityTakeoffPanel";
import { SchedulesPanel } from "../panels/SchedulesPanel";
import { SheetManagerPanel } from "../panels/SheetManagerPanel";
import { SimulationPanel } from "../panels/SimulationPanel";
import { ToolPalette } from "../panels/ToolPalette";
import { CommandPalette } from "../ui/CommandPalette";
import { OnboardingTour } from "../ui/OnboardingTour";
import { Viewport } from "../viewport/Viewport";
import { BottomSheet } from "./BottomSheet";
import { MobileBottomNav, type MobileTabId } from "./MobileBottomNav";
import { PresentationMode } from "./PresentationMode";
import { RevisionManager } from "./RevisionManager";

export function MobileShell() {
  const [activeTab, setActiveTab] = useState<MobileTabId>("design");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [projectTitle] = useState("Meridian House");
  const setShellMode = useStore((s) => s.setShellMode);
  const shellMode = useStore((s) => s.shellMode);
  const togglePanel = useStore((s) => s.togglePanel);
  const showSimulation = useStore((s) => s.showSimulation);
  const showDocumentation = useStore((s) => s.showDocumentation);
  const showCostEstimator = useStore((s) => s.showCostEstimator);
  const showPlugin = useStore((s) => s.showPlugin);
  const renderMode = useStore((s) => s.renderMode);
  const setRenderMode = useStore((s) => s.setRenderMode);
  const viewMode = useStore((s) => s.viewMode);
  const setViewMode = useStore((s) => s.setViewMode);

  const handleTabChange = (tab: MobileTabId) => {
    setActiveTab(tab);
    setSheetOpen(true);
  };

  const handleSave = () => {
    toast.success("Project saved");
  };

  const tabTitle: Record<MobileTabId, string> = {
    design: "Design Tools",
    analyze: "Analysis",
    estimate: "Cost Estimate",
    manage: "Project Manager",
    settings: "Settings",
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-background">
      {/* Top bar */}
      <header
        data-ocid="mobile.top_bar"
        className="flex items-center justify-between px-3 h-14 border-b border-border flex-shrink-0 z-40"
        style={{ background: "oklch(var(--card))" }}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-ocid="mobile.top_bar.save_button"
            onClick={handleSave}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Save project"
          >
            <Save size={18} />
          </button>
          <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Cloud size={10} />
            <span>Saved</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <Box size={14} className="text-primary" />
          <span className="text-sm font-semibold text-foreground truncate max-w-[140px]">
            {projectTitle}
          </span>
        </div>

        <button
          type="button"
          data-ocid="mobile.top_bar.menu_button"
          onClick={() => setMenuOpen(true)}
          className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
      </header>

      {/* Viewport */}
      <main className="flex-1 overflow-hidden relative">
        <Viewport />

        {/* Floating view controls */}
        <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-1 pointer-events-auto">
            <div className="flex items-center rounded-lg overflow-hidden border border-border bg-card/90 backdrop-blur-sm">
              {(["wireframe", "shaded", "rendered"] as const).map((rm) => (
                <button
                  key={rm}
                  type="button"
                  data-ocid={`mobile.render_${rm}.toggle`}
                  onClick={() => setRenderMode(rm)}
                  className={`px-2.5 py-1.5 text-[10px] font-medium transition-colors min-h-[32px] ${
                    renderMode === rm
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {rm.charAt(0).toUpperCase() + rm.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 pointer-events-auto">
            <div className="flex items-center rounded-lg overflow-hidden border border-border bg-card/90 backdrop-blur-sm">
              {(
                [
                  { id: "3d", label: "3D" },
                  { id: "plan", label: "Plan" },
                  { id: "front", label: "Elev" },
                ] as const
              ).map((v) => (
                <button
                  key={v.id}
                  type="button"
                  data-ocid={`mobile.view_${v.id}.button`}
                  onClick={() => setViewMode(v.id)}
                  className={`px-2.5 py-1.5 text-[10px] font-medium transition-colors min-h-[32px] ${
                    viewMode === v.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom nav */}
      <MobileBottomNav activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Bottom sheet for active tab */}
      <BottomSheet
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={tabTitle[activeTab]}
      >
        {activeTab === "design" && (
          <div className="flex flex-col gap-4">
            <div>
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Tools
              </h4>
              <ToolPalette compact />
            </div>
            <div>
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Properties
              </h4>
              <PropertiesPanel />
            </div>
          </div>
        )}
        {activeTab === "analyze" && (
          <div className="flex flex-col gap-4">
            <QuantityTakeoffPanel />
            {showSimulation && (
              <SimulationPanel onClose={() => togglePanel("simulation")} />
            )}
            <ClashDetectionPanel />
          </div>
        )}
        {activeTab === "estimate" && (
          <div className="flex flex-col gap-4">
            {showCostEstimator ? (
              <CostEstimator onClose={() => togglePanel("costEstimator")} />
            ) : (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  Cost estimator is disabled.
                </p>
                <button
                  type="button"
                  data-ocid="mobile.estimate.enable_button"
                  onClick={() => togglePanel("costEstimator")}
                  className="mt-3 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium min-h-[44px]"
                >
                  Enable Cost Estimator
                </button>
              </div>
            )}
          </div>
        )}
        {activeTab === "manage" && (
          <div className="flex flex-col gap-4">
            <ProjectBrowser />
            <LayersPanel />
            <SchedulesPanel />
            <SheetManagerPanel />
          </div>
        )}
        {activeTab === "settings" && (
          <div className="flex flex-col gap-4">
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                View
              </h4>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-foreground">Shell Mode</span>
                <button
                  type="button"
                  data-ocid="mobile.settings.shell_toggle"
                  onClick={() =>
                    setShellMode(shellMode === "classic" ? "studio" : "classic")
                  }
                  className="px-3 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition-colors min-h-[44px]"
                >
                  {shellMode === "classic"
                    ? "Switch to Studio"
                    : "Switch to Classic"}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Panels
              </h4>
              {[
                { id: "simulation", label: "Simulation" },
                { id: "documentation", label: "Documentation" },
                { id: "costEstimator", label: "Cost Estimator" },
                { id: "plugin", label: "Plugin Editor" },
              ].map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between py-2"
                >
                  <span className="text-sm text-foreground">{p.label}</span>
                  <button
                    type="button"
                    data-ocid={`mobile.settings.${p.id}.toggle`}
                    onClick={() => togglePanel(p.id)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium min-h-[44px] transition-colors ${
                      (p.id === "simulation" && showSimulation) ||
                      (p.id === "documentation" && showDocumentation) ||
                      (p.id === "costEstimator" && showCostEstimator) ||
                      (p.id === "plugin" && showPlugin)
                        ? "bg-primary text-primary-foreground"
                        : "border border-border text-foreground hover:bg-secondary"
                    }`}
                  >
                    {(p.id === "simulation" && showSimulation) ||
                    (p.id === "documentation" && showDocumentation) ||
                    (p.id === "costEstimator" && showCostEstimator) ||
                    (p.id === "plugin" && showPlugin)
                      ? "On"
                      : "Off"}
                  </button>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Help
              </h4>
              <button
                type="button"
                data-ocid="mobile.settings.restart_tour"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("fw_restart_tour"))
                }
                className="w-full px-3 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition-colors min-h-[44px] text-left"
              >
                Restart Onboarding Tour
              </button>
            </div>
          </div>
        )}
      </BottomSheet>

      {/* Menu sheet */}
      <BottomSheet
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        title="Menu"
      >
        <div className="flex flex-col gap-2">
          {[
            {
              label: "Command Palette",
              action: () => togglePanel("commandPalette"),
            },
            {
              label: "Presentation Mode",
              action: () => togglePanel("presentation"),
            },
            {
              label: "Material Library",
              action: () => togglePanel("materialLibrary"),
            },
            {
              label: "Revision Manager",
              action: () => togglePanel("revisionManager"),
            },
            {
              label: "Clash Detection",
              action: () => togglePanel("clashPanel"),
            },
            {
              label: "Quantity Takeoff",
              action: () => togglePanel("quantityTakeoff"),
            },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              data-ocid={`mobile.menu.${item.label.toLowerCase().replace(/\s+/g, "_")}.button`}
              onClick={() => {
                item.action();
                setMenuOpen(false);
              }}
              className="w-full px-4 py-3 rounded-lg text-sm text-foreground hover:bg-secondary transition-colors min-h-[44px] text-left"
            >
              {item.label}
            </button>
          ))}
        </div>
      </BottomSheet>

      <CommandPalette />
      <OnboardingTour />
      <PresentationMode />
      <RevisionManager />
      <Toaster />
    </div>
  );
}
