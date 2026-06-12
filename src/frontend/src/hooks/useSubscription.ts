import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type SubscriptionTier = "free" | "pro" | "business";

export interface SubscriptionState {
  tier: SubscriptionTier;
  projectCount: number;
  canCreate: boolean;
  isLoading: boolean;
}

function parseTier(tier: string): SubscriptionTier {
  const t = tier.toLowerCase();
  if (t === "pro") return "pro";
  if (t === "business") return "business";
  return "free";
}

export function useSubscription() {
  const { actor, isFetching: actorLoading } = useActor(createActor);
  const queryClient = useQueryClient();

  const tierQuery = useQuery<SubscriptionTier>({
    queryKey: ["subscription", "tier"],
    queryFn: async () => {
      if (!actor) return "free";
      try {
        const result = await actor.getSubscriptionTier();
        return parseTier(result);
      } catch {
        return "free";
      }
    },
    enabled: !!actor && !actorLoading,
    staleTime: 60_000,
  });

  const countQuery = useQuery<number>({
    queryKey: ["subscription", "projectCount"],
    queryFn: async () => {
      if (!actor) return 0;
      try {
        const result = await actor.getProjectCount();
        return Number(result);
      } catch {
        return 0;
      }
    },
    enabled: !!actor && !actorLoading,
    staleTime: 30_000,
  });

  const canCreateQuery = useQuery<boolean>({
    queryKey: ["subscription", "canCreate"],
    queryFn: async () => {
      if (!actor) return true;
      try {
        return await actor.canCreateProject();
      } catch {
        return true;
      }
    },
    enabled: !!actor && !actorLoading,
    staleTime: 30_000,
  });

  const upgradeMutation = useMutation({
    mutationFn: async (tier: SubscriptionTier) => {
      if (!actor) throw new Error("Backend not available");
      await actor.setSubscriptionTier(tier);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["subscription"] });
    },
  });

  const isLoading =
    actorLoading ||
    tierQuery.isLoading ||
    countQuery.isLoading ||
    canCreateQuery.isLoading;

  return {
    tier: tierQuery.data ?? "free",
    projectCount: countQuery.data ?? 0,
    canCreate: canCreateQuery.data ?? true,
    upgradeTier: upgradeMutation.mutate,
    isUpgrading: upgradeMutation.isPending,
    isLoading,
  };
}
