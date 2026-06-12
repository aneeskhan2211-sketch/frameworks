import { useCallback, useMemo, useState } from "react";
import { useSubscription } from "./useSubscription";

export interface ProjectLimitState {
  projectCount: number;
  hasReachedLimit: boolean;
  showUpgradeModal: boolean;
  setShowUpgradeModal: (show: boolean) => void;
  openUpgradeModal: () => void;
  closeUpgradeModal: () => void;
}

export function useProjectLimit(): ProjectLimitState {
  const { tier, projectCount, canCreate, isLoading } = useSubscription();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const hasReachedLimit = useMemo(() => {
    if (isLoading) return false;
    if (tier !== "free") return false;
    return !canCreate || projectCount >= 3;
  }, [tier, projectCount, canCreate, isLoading]);

  const openUpgradeModal = useCallback(() => {
    setShowUpgradeModal(true);
  }, []);

  const closeUpgradeModal = useCallback(() => {
    setShowUpgradeModal(false);
  }, []);

  return {
    projectCount,
    hasReachedLimit,
    showUpgradeModal,
    setShowUpgradeModal,
    openUpgradeModal,
    closeUpgradeModal,
  };
}
