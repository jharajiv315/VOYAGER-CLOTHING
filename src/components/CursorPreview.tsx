"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  ReactNode,
  useCallback,
} from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

export interface PreviewPayload {
  image: string;
  title: string;
  subtitle?: string;
  tag?: string;
  objectFit?: "cover" | "contain";
}

interface CursorPreviewContextValue {
  showPreview: (payload: PreviewPayload) => void;
  hidePreview: () => void;
}

const CursorPreviewContext = createContext<CursorPreviewContextValue | null>(
  null
);

export function CursorPreviewProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [preview, setPreview] = useState<PreviewPayload | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const rawRotate = useMotionValue(0);
  const prevClientX = useRef<number | null>(null);

  const x = useSpring(rawX, { stiffness: 300, damping: 30, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 300, damping: 30, mass: 0.4 });
  const rotate = useSpring(rawRotate, { stiffness: 220, damping: 24 });

  useEffect(() => {
    setPreview(null);
  }, [pathname]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouch(window.matchMedia("(pointer: coarse)").matches);
    }
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const handleBlurOrEsc = (e: KeyboardEvent | FocusEvent) => {
      if (e.type === "blur" || (e as KeyboardEvent).key === "Escape") {
        setPreview(null);
      }
    };

    const handleMove = (e: PointerEvent) => {
      const cardW = 216;
      const cardH = 278;
      const offsetX = 24;
      const offsetY = 20;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const targetX =
        e.clientX + offsetX + cardW > vw - 16
          ? e.clientX - cardW - 20
          : e.clientX + offsetX;
      const targetY =
        e.clientY + offsetY + cardH > vh - 16
          ? Math.max(16, e.clientY - cardH + 24)
          : e.clientY + offsetY;

      rawX.set(targetX);
      rawY.set(targetY);

      if (prevClientX.current !== null) {
        const dx = e.clientX - prevClientX.current;
        const clamped = Math.max(-3.5, Math.min(3.5, dx * 0.18));
        rawRotate.set(clamped);
      }
      prevClientX.current = e.clientX;
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("blur", handleBlurOrEsc);
    window.addEventListener("keydown", handleBlurOrEsc);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("blur", handleBlurOrEsc);
      window.removeEventListener("keydown", handleBlurOrEsc);
    };
  }, [isTouch, rawX, rawY, rawRotate]);

  const showPreview = useCallback((payload: PreviewPayload) => {
    setPreview(payload);
  }, []);

  const hidePreview = useCallback(() => {
    setPreview(null);
    rawRotate.set(0);
  }, [rawRotate]);

  return (
    <CursorPreviewContext.Provider value={{ showPreview, hidePreview }}>
      {children}

      {!isTouch && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          <AnimatePresence>
            {preview && (
              <motion.div
                key={preview.image + preview.title}
                style={{ x, y, rotate }}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  duration: 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-[210px] rounded-2xl bg-[#F5F5F3]/95 backdrop-blur-md border border-black/10 p-2.5 shadow-[0_24px_48px_-14px_rgba(10,10,10,0.24)] will-change-transform"
              >
                <div className="relative aspect-[4/4.2] w-full rounded-xl overflow-hidden bg-[#E1E0DE]">
                  <Image
                    src={preview.image}
                    alt={preview.title}
                    fill
                    sizes="210px"
                    className={
                      preview.objectFit === "contain"
                        ? "object-contain p-3"
                        : "object-cover object-top"
                    }
                  />
                  {preview.tag && (
                    <span className="absolute top-2 left-2 rounded-md bg-[#0A0A0A]/85 text-white font-mono-tech text-[9px] tracking-[0.16em] uppercase px-2 py-0.5">
                      {preview.tag}
                    </span>
                  )}
                </div>
                <div className="pt-2.5 px-1 pb-0.5 flex items-baseline justify-between gap-2">
                  <span className="text-[11px] font-bold tracking-[0.06em] uppercase text-[#0A0A0A] truncate">
                    {preview.title}
                  </span>
                  {preview.subtitle && (
                    <span className="font-mono-tech text-[9px] tracking-[0.12em] text-neutral-500 shrink-0 uppercase">
                      {preview.subtitle}
                    </span>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </CursorPreviewContext.Provider>
  );
}

export function useCursorPreview() {
  const ctx = useContext(CursorPreviewContext);
  if (!ctx) {
    return {
      showPreview: () => {},
      hidePreview: () => {},
    };
  }
  return ctx;
}
