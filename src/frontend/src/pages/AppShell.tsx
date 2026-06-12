import { useEffect } from "react";
import { ClassicShell } from "../components/shell/ClassicShell";
import { MobileShell } from "../components/shell/MobileShell";
import { StudioShell } from "../components/shell/StudioShell";
import { generateMeridianHouse } from "../data/meridianHouse";
import { useIsMobile } from "../hooks/use-mobile";
import { loadSavedState, useAutoSave } from "../hooks/useAutoSave";
import { useToolShortcuts } from "../hooks/useToolShortcuts";
import { useUndoRedo } from "../hooks/useUndoRedo";
import { useStore } from "../store/useStore";

export function AppShell() {
  const shellMode = useStore((s) => s.shellMode);
  const setElements = useStore((s) => s.setElements);
  const setLevels = useStore((s) => s.setLevels);
  const setLayers = useStore((s) => s.setLayers);
  const isMobile = useIsMobile(768);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional init-only effect
  useEffect(() => {
    const saved = loadSavedState();
    if (saved?.elements?.length) {
      setElements(saved.elements);
      if (saved.levels) setLevels(saved.levels);
      if (saved.layers) setLayers(saved.layers);
    } else {
      setElements(generateMeridianHouse());
    }
  }, []);

  useAutoSave();
  useUndoRedo();
  useToolShortcuts();

  if (isMobile) return <MobileShell />;
  return shellMode === "classic" ? <ClassicShell /> : <StudioShell />;
}
