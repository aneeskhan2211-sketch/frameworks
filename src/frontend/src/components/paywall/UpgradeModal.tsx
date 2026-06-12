import { Button } from "@/components/ui/button";
import { useSubscription } from "@/hooks/useSubscription";
import type { SubscriptionTier } from "@/hooks/useSubscription";
import { Building2, Check, Crown, X, Zap } from "lucide-react";

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
}

interface TierInfo {
  id: SubscriptionTier;
  name: string;
  price: number;
  priceLabel: string;
  icon: React.ReactNode;
  color: string;
  features: string[];
  cta: string;
}

const tiers: TierInfo[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    priceLabel: "Rs 0",
    icon: <Zap size={18} />,
    color: "text-muted-foreground",
    features: [
      "Up to 3 projects",
      "Basic drawing tools",
      "Standard export formats",
      "Community support",
    ],
    cta: "Current Plan",
  },
  {
    id: "pro",
    name: "Pro",
    price: 499,
    priceLabel: "Rs 499",
    icon: <Crown size={18} />,
    color: "text-primary",
    features: [
      "Unlimited projects",
      "All drawing & BIM tools",
      "Cloud save & sync",
      "Priority processing",
      "Advanced measurements",
      "Email support",
    ],
    cta: "Upgrade to Pro",
  },
  {
    id: "business",
    name: "Business",
    price: 1499,
    priceLabel: "Rs 1,499",
    icon: <Building2 size={18} />,
    color: "text-amber-400",
    features: [
      "Unlimited projects",
      "All Pro features",
      "Priority support",
      "Custom integrations",
      "Team collaboration",
      "Dedicated account manager",
    ],
    cta: "Upgrade to Business",
  },
];

function formatPrice(price: number): string {
  if (price === 0) return "Rs 0";
  return `Rs ${price.toLocaleString("en-IN")}`;
}

export function UpgradeModal({ open, onClose }: UpgradeModalProps) {
  const { tier: currentTier, upgradeTier, isUpgrading } = useSubscription();

  if (!open) return null;

  return (
    <div
      data-ocid="upgrade_modal.dialog"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      role="presentation"
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl border border-border bg-card shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Upgrade Your Plan
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              You&apos;ve reached the limit of 3 projects on the Free plan.
            </p>
          </div>
          <button
            type="button"
            data-ocid="upgrade_modal.close_button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Close upgrade modal"
          >
            <X size={16} />
          </button>
        </div>

        {/* Current plan badge */}
        <div className="px-5 py-3 bg-secondary/50 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Current plan:</span>
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${
                currentTier === "free"
                  ? "bg-muted text-muted-foreground"
                  : currentTier === "pro"
                    ? "bg-primary/15 text-primary"
                    : "bg-amber-500/15 text-amber-400"
              }`}
            >
              {currentTier === "free" && <Zap size={10} />}
              {currentTier === "pro" && <Crown size={10} />}
              {currentTier === "business" && <Building2 size={10} />}
              {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)}
            </span>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {tiers.map((t) => {
            const isCurrent = currentTier === t.id;
            const isPro = t.id === "pro";
            const isBusiness = t.id === "business";

            return (
              <div
                key={t.id}
                className={`relative rounded-lg border p-4 flex flex-col ${
                  isCurrent
                    ? "border-primary/50 bg-primary/5"
                    : "border-border bg-background"
                }`}
              >
                {isCurrent && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-medium">
                    Current
                  </span>
                )}

                <div className="flex items-center gap-2 mb-2">
                  <span className={t.color}>{t.icon}</span>
                  <span className="text-sm font-semibold text-foreground">
                    {t.name}
                  </span>
                </div>

                <div className="mb-3">
                  <span className="text-xl font-bold text-foreground">
                    {formatPrice(t.price)}
                  </span>
                  {t.price > 0 && (
                    <span className="text-xs text-muted-foreground">
                      /month
                    </span>
                  )}
                </div>

                <ul className="flex-1 space-y-1.5 mb-4">
                  {t.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-1.5 text-[11px] text-muted-foreground"
                    >
                      <Check
                        size={12}
                        className="mt-0.5 flex-shrink-0 text-success"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {isCurrent ? (
                  <Button
                    variant="outline"
                    className="w-full text-xs h-9"
                    disabled
                  >
                    Current Plan
                  </Button>
                ) : (
                  <Button
                    variant={isPro ? "default" : "outline"}
                    className={`w-full text-xs h-9 ${
                      isBusiness
                        ? "border-amber-500/40 text-amber-400 hover:bg-amber-500/10"
                        : ""
                    }`}
                    onClick={() => {
                      upgradeTier(t.id);
                      onClose();
                    }}
                    disabled={isUpgrading}
                    data-ocid={`upgrade_modal.${t.id}_button`}
                  >
                    {isUpgrading ? "Upgrading..." : t.cta}
                  </Button>
                )}
              </div>
            );
          })}
        </div>

        {/* Feature comparison */}
        <div className="px-5 pb-5">
          <h3 className="text-xs font-semibold text-foreground mb-3 uppercase tracking-wider">
            Feature Comparison
          </h3>
          <div className="rounded-lg border border-border overflow-hidden">
            <table className="w-full text-[11px]">
              <thead>
                <tr className="bg-secondary">
                  <th className="text-left px-3 py-2 text-muted-foreground font-medium">
                    Feature
                  </th>
                  <th className="text-center px-2 py-2 text-muted-foreground font-medium w-20">
                    Free
                  </th>
                  <th className="text-center px-2 py-2 text-primary font-medium w-20">
                    Pro
                  </th>
                  <th className="text-center px-2 py-2 text-amber-400 font-medium w-20">
                    Business
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Projects", "3 max", "Unlimited", "Unlimited"],
                  ["Drawing Tools", "Basic", "All", "All"],
                  ["Cloud Save", "—", "Check", "Check"],
                  ["Measurements", "Basic", "Advanced", "Advanced"],
                  ["Support", "Community", "Email", "Priority"],
                  ["Integrations", "—", "—", "Check"],
                ].map(([feature, free, pro, business], i) => (
                  <tr
                    key={feature}
                    className={
                      i % 2 === 0 ? "bg-background" : "bg-secondary/30"
                    }
                  >
                    <td className="px-3 py-2 text-foreground">{feature}</td>
                    <td className="text-center px-2 py-2 text-muted-foreground">
                      {free === "Check" ? (
                        <Check size={12} className="mx-auto text-success" />
                      ) : free === "—" ? (
                        <span className="text-muted-foreground/40">—</span>
                      ) : (
                        free
                      )}
                    </td>
                    <td className="text-center px-2 py-2 text-muted-foreground">
                      {pro === "Check" ? (
                        <Check size={12} className="mx-auto text-success" />
                      ) : (
                        pro
                      )}
                    </td>
                    <td className="text-center px-2 py-2 text-muted-foreground">
                      {business === "Check" ? (
                        <Check size={12} className="mx-auto text-success" />
                      ) : (
                        business
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
