import {
  BarChart3,
  Calculator,
  FolderOpen,
  Pencil,
  Settings,
} from "lucide-react";

export type MobileTabId =
  | "design"
  | "analyze"
  | "estimate"
  | "manage"
  | "settings";

interface MobileBottomNavProps {
  activeTab: MobileTabId;
  onTabChange: (tab: MobileTabId) => void;
}

const tabs: Array<{ id: MobileTabId; label: string; icon: typeof Pencil }> = [
  { id: "design", label: "Design", icon: Pencil },
  { id: "analyze", label: "Analyze", icon: BarChart3 },
  { id: "estimate", label: "Estimate", icon: Calculator },
  { id: "manage", label: "Manage", icon: FolderOpen },
  { id: "settings", label: "Settings", icon: Settings },
];

export function MobileBottomNav({
  activeTab,
  onTabChange,
}: MobileBottomNavProps) {
  return (
    <nav
      data-ocid="mobile.bottom_nav"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-border"
      style={{ background: "oklch(var(--card))" }}
    >
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              data-ocid={`mobile.nav.${tab.id}.tab`}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-[44px] min-h-[44px] px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="text-[10px] font-medium">{tab.label}</span>
              {isActive && (
                <span className="absolute bottom-1 w-6 h-0.5 rounded-full bg-primary" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
