import { Button } from "@/components/ui/button";
import { useSubscription } from "@/hooks/useSubscription";
import type { SubscriptionTier } from "@/hooks/useSubscription";
import { Building2, Check, Crown, Zap } from "lucide-react";

interface TierInfo {
  id: SubscriptionTier;
  name: string;
  price: number;
  icon: React.ReactNode;
  colorClass: string;
  borderClass: string;
  badgeClass: string;
  features: string[];
  cta: string;
  ctaVariant: "default" | "outline" | "secondary";
}

const tiers: TierInfo[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    icon: <Zap size={20} />,
    colorClass: "text-muted-foreground",
    borderClass: "border-border",
    badgeClass: "bg-muted text-muted-foreground",
    features: [
      "Up to 3 projects",
      "Basic drawing tools",
      "Standard export formats",
      "Community support",
      "Basic measurements",
    ],
    cta: "Get Started",
    ctaVariant: "outline",
  },
  {
    id: "pro",
    name: "Pro",
    price: 499,
    icon: <Crown size={20} />,
    colorClass: "text-primary",
    borderClass: "border-primary/40",
    badgeClass: "bg-primary/15 text-primary",
    features: [
      "Unlimited projects",
      "All drawing & BIM tools",
      "Cloud save & sync",
      "Priority processing",
      "Advanced measurements",
      "Quantity takeoff auto-calc",
      "Email support",
    ],
    cta: "Upgrade to Pro",
    ctaVariant: "default",
  },
  {
    id: "business",
    name: "Business",
    price: 1499,
    icon: <Building2 size={20} />,
    colorClass: "text-amber-400",
    borderClass: "border-amber-500/40",
    badgeClass: "bg-amber-500/15 text-amber-400",
    features: [
      "Unlimited projects",
      "All Pro features included",
      "Priority support",
      "Custom integrations",
      "Team collaboration",
      "Dedicated account manager",
      "SLA guarantee",
    ],
    cta: "Upgrade to Business",
    ctaVariant: "outline",
  },
];

function formatPrice(price: number): string {
  if (price === 0) return "Rs 0";
  return `Rs ${price.toLocaleString("en-IN")}`;
}

export function PricingPage() {
  const { tier: currentTier, upgradeTier, isUpgrading } = useSubscription();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Simple, Transparent Pricing
          </h1>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Choose the plan that fits your workflow. All plans include core
            FrameWorks features.
          </p>
        </div>
      </div>

      {/* Pricing cards */}
      <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {tiers.map((t) => {
            const isCurrent = currentTier === t.id;

            return (
              <div
                key={t.id}
                className={`relative rounded-xl border p-5 sm:p-6 flex flex-col transition-shadow hover:shadow-lg ${
                  isCurrent
                    ? "border-primary/50 bg-primary/5 shadow-md"
                    : `${t.borderClass} bg-card`
                }`}
              >
                {isCurrent && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-semibold uppercase tracking-wider">
                    Current Plan
                  </span>
                )}

                <div className="flex items-center gap-2.5 mb-3">
                  <span className={t.colorClass}>{t.icon}</span>
                  <span className="text-base font-semibold text-foreground">
                    {t.name}
                  </span>
                </div>

                <div className="mb-4">
                  <span className="text-3xl font-bold text-foreground">
                    {formatPrice(t.price)}
                  </span>
                  {t.price > 0 && (
                    <span className="text-sm text-muted-foreground ml-1">
                      /month
                    </span>
                  )}
                </div>

                <ul className="flex-1 space-y-2 mb-5">
                  {t.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <Check
                        size={14}
                        className="mt-0.5 flex-shrink-0 text-success"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={t.ctaVariant}
                  className={`w-full text-xs h-10 ${
                    t.id === "business"
                      ? "border-amber-500/40 text-amber-400 hover:bg-amber-500/10"
                      : ""
                  }`}
                  onClick={() => {
                    if (!isCurrent) upgradeTier(t.id);
                  }}
                  disabled={isCurrent || isUpgrading}
                  data-ocid={`pricing.${t.id}_button`}
                >
                  {isCurrent
                    ? "Current Plan"
                    : isUpgrading
                      ? "Upgrading..."
                      : t.cta}
                </Button>
              </div>
            );
          })}
        </div>

        {/* Feature comparison table */}
        <div className="mt-10 sm:mt-14">
          <h2 className="text-lg font-semibold text-foreground mb-4 text-center">
            Compare All Features
          </h2>
          <div className="rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-secondary">
                    <th className="text-left px-4 py-3 text-muted-foreground font-medium sticky left-0 bg-secondary z-10">
                      Feature
                    </th>
                    <th className="text-center px-3 py-3 text-muted-foreground font-medium w-28">
                      Free
                    </th>
                    <th className="text-center px-3 py-3 text-primary font-medium w-28">
                      Pro
                    </th>
                    <th className="text-center px-3 py-3 text-amber-400 font-medium w-28">
                      Business
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Projects", "3 max", "Unlimited", "Unlimited"],
                    ["Drawing Tools", "Basic", "All", "All"],
                    ["BIM Features", "—", "Check", "Check"],
                    ["Cloud Save", "—", "Check", "Check"],
                    ["Measurements", "Basic", "Advanced", "Advanced"],
                    ["Quantity Takeoff", "Manual", "Auto-calc", "Auto-calc"],
                    ["Export Formats", "Basic", "All", "All"],
                    ["Support", "Community", "Email", "Priority"],
                    ["Integrations", "—", "—", "Check"],
                    ["Team Collaboration", "—", "—", "Check"],
                  ].map(([feature, free, pro, business], i) => (
                    <tr
                      key={feature}
                      className={
                        i % 2 === 0 ? "bg-background" : "bg-secondary/20"
                      }
                    >
                      <td className="px-4 py-2.5 text-foreground font-medium sticky left-0 bg-inherit z-10">
                        {feature}
                      </td>
                      <td className="text-center px-3 py-2.5 text-muted-foreground">
                        {free === "Check" ? (
                          <Check size={14} className="mx-auto text-success" />
                        ) : free === "—" ? (
                          <span className="text-muted-foreground/30">—</span>
                        ) : (
                          free
                        )}
                      </td>
                      <td className="text-center px-3 py-2.5 text-muted-foreground">
                        {pro === "Check" ? (
                          <Check size={14} className="mx-auto text-success" />
                        ) : (
                          pro
                        )}
                      </td>
                      <td className="text-center px-3 py-2.5 text-muted-foreground">
                        {business === "Check" ? (
                          <Check size={14} className="mx-auto text-success" />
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

        {/* FAQ / footer note */}
        <div className="mt-8 text-center">
          <p className="text-[11px] text-muted-foreground">
            All prices are in Indian Rupees (INR). Cancel anytime. No hidden
            fees.
          </p>
        </div>
      </div>
    </div>
  );
}
