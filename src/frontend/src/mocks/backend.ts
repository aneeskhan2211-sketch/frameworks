import type { Principal } from "@icp-sdk/core/principal";
import type { backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  __userPreferences: async (_ko: Principal | null, _count: bigint | null) => [],
  __userProjects: async () => ({}),
  __userSubscriptions: async (_ko: Principal | null, _count: bigint | null) => [],
  canCreateProject: async () => true,
  deleteProject: async (_name: string) => undefined,
  getProjectCount: async () => BigInt(2),
  getSubscriptionTier: async () => "free",
  listProjects: async () => [
    {
      name: "Residential Duplex - Phase 1",
      lastModified: BigInt(Date.now() * 1_000_000 - 86400_000_000_000),
      elementCount: BigInt(48),
    },
    {
      name: "Commercial Office Block",
      lastModified: BigInt(Date.now() * 1_000_000 - 172800_000_000_000),
      elementCount: BigInt(127),
    },
  ],
  loadPreferences: async () => ({
    beginnerMode: false,
    highContrast: false,
    renderMode: "3d",
    shellMode: false,
  }),
  loadProject: async (name: string) => ({
    name,
    lastModified: BigInt(Date.now() * 1_000_000),
    state: "{}",
    elementCount: BigInt(48),
  }),
  savePreferences: async () => undefined,
  saveProject: async () => undefined,
  setSubscriptionTier: async () => undefined,
};
