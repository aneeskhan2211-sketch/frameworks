import { X } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  snapPoints?: [string, string];
}

export function BottomSheet({
  isOpen,
  onClose,
  title,
  children,
  snapPoints = ["60%", "95%"],
}: BottomSheetProps) {
  const [snapIndex, setSnapIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef(0);
  const startHeightRef = useRef(0);

  useEffect(() => {
    if (isOpen) {
      setSnapIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentHeight = snapPoints[snapIndex];

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsDragging(true);
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    startYRef.current = clientY;
    startHeightRef.current = sheetRef.current?.offsetHeight ?? 0;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging) return;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    const delta = startYRef.current - clientY;
    if (sheetRef.current) {
      const newHeight = Math.min(
        Math.max(startHeightRef.current + delta, 120),
        window.innerHeight * 0.95,
      );
      sheetRef.current.style.height = `${newHeight}px`;
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    if (!sheetRef.current) return;
    const h = sheetRef.current.offsetHeight;
    const vh = window.innerHeight;
    const p60 = vh * 0.6;
    const p95 = vh * 0.95;
    const mid = (p60 + p95) / 2;
    if (h < p60 * 0.6) {
      onClose();
    } else if (h < mid) {
      sheetRef.current.style.height = snapPoints[0];
      setSnapIndex(0);
    } else {
      sheetRef.current.style.height = snapPoints[1];
      setSnapIndex(1);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] md:hidden">
      {/* Backdrop */}
      <div
        data-ocid="mobile.bottom_sheet.backdrop"
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
        onKeyDown={(e) => {
          if (e.key === "Escape") onClose();
        }}
        role="presentation"
      />

      {/* Sheet */}
      <div
        ref={sheetRef}
        data-ocid="mobile.bottom_sheet.sheet"
        className="absolute bottom-0 left-0 right-0 rounded-t-2xl border-t border-border flex flex-col overflow-hidden"
        style={{
          height: currentHeight,
          background: "oklch(var(--card))",
          transition: isDragging ? "none" : "height 0.25s ease-out",
        }}
      >
        {/* Drag handle */}
        <div
          className="flex items-center justify-center pt-2 pb-1 cursor-grab active:cursor-grabbing"
          onMouseDown={handleTouchStart}
          onMouseMove={handleTouchMove}
          onMouseUp={handleTouchEnd}
          onMouseLeave={handleTouchEnd}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="w-10 h-1 rounded-full bg-muted-foreground/40" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 pb-2 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <button
            type="button"
            data-ocid="mobile.bottom_sheet.close_button"
            onClick={onClose}
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close sheet"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">{children}</div>
      </div>
    </div>
  );
}
