import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { toast } from "sonner";
import { createActor } from "../backend";
import { useStore } from "../store/useStore";

export function useCloudSync() {
  const { actor } = useActor(createActor);
  const { identity, isLoginSuccess } = useInternetIdentity();
  const isAuthenticated = isLoginSuccess && !!identity;

  const elements = useStore((s) => s.elements);
  const levels = useStore((s) => s.levels);
  const layers = useStore((s) => s.layers);
  const annotations = useStore((s) => s.annotations);
  const savedViews = useStore((s) => s.savedViews);
  const setElements = useStore((s) => s.setElements);

  async function saveToCloud(projectName: string): Promise<void> {
    if (!isAuthenticated || !actor) {
      toast.error("Please log in first");
      return;
    }
    try {
      const payload = JSON.stringify({
        elements,
        levels,
        layers,
        annotations,
        savedViews,
      });
      await actor.saveProject(projectName, payload, BigInt(elements.length));
      toast.success("Saved to cloud \u2713");
    } catch (err) {
      toast.error("Cloud save failed");
      console.error(err);
    }
  }

  async function loadFromCloud(projectName: string): Promise<void> {
    if (!isAuthenticated || !actor) {
      toast.error("Please log in first");
      return;
    }
    try {
      const project = await actor.loadProject(projectName);
      const data = JSON.parse(project.state);
      if (data.elements) setElements(data.elements);
      toast.success(`Loaded "${projectName}"`);
    } catch (err) {
      toast.error("Failed to load project");
      console.error(err);
    }
  }

  async function listCloudProjects() {
    if (!isAuthenticated || !actor) return [];
    try {
      return await actor.listProjects();
    } catch {
      return [];
    }
  }

  async function deleteCloudProject(projectName: string): Promise<void> {
    if (!isAuthenticated || !actor) return;
    try {
      await actor.deleteProject(projectName);
      toast.success(`Deleted "${projectName}"`);
    } catch (err) {
      toast.error("Delete failed");
      console.error(err);
    }
  }

  return {
    isAuthenticated,
    principal: identity?.getPrincipal().toString() ?? null,
    saveToCloud,
    loadFromCloud,
    listCloudProjects,
    deleteCloudProject,
  };
}
