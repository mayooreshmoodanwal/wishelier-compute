"use client";

import {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  type ReactNode,
} from "react";
import { X } from "lucide-react";
import { PilotAccessForm } from "@/components/PilotAccessForm";

interface PilotDialogOptions {
  region?: "DEL-NCR-01" | "BOM-01";
  workloadType?: string;
}

interface PilotDialogContextValue {
  openPilotDialog: (options?: PilotDialogOptions) => void;
  closePilotDialog: () => void;
}

const PilotDialogContext = createContext<PilotDialogContextValue | null>(null);

export function usePilotDialog(): PilotDialogContextValue {
  const ctx = useContext(PilotDialogContext);
  if (!ctx) {
    return {
      openPilotDialog: () => {},
      closePilotDialog: () => {},
    };
  }
  return ctx;
}

export function PilotDialogProvider({
  children,
  endpointConfiguredHint,
}: {
  children: ReactNode;
  endpointConfiguredHint?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [dialogOptions, setDialogOptions] = useState<PilotDialogOptions>({
    region: "DEL-NCR-01",
    workloadType: "",
  });
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const pressedOutsideRef = useRef(false);

  function openPilotDialog(options?: PilotDialogOptions) {
    setDialogOptions({
      region: options?.region ?? "DEL-NCR-01",
      workloadType: options?.workloadType ?? "",
    });
    setOpen(true);
    const dlg = dialogRef.current;
    if (dlg && !dlg.open) {
      dlg.showModal();
    }
  }

  function closePilotDialog() {
    const dlg = dialogRef.current;
    if (dlg && dlg.open) {
      dlg.close();
    }
    setOpen(false);
  }

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    function handleClose() {
      if (dlg) {
        dlg.returnValue = "";
      }
      setOpen(false);
    }

    dlg.addEventListener("close", handleClose);
    return () => dlg.removeEventListener("close", handleClose);
  }, []);

  function isPointerOutside(
    e: React.PointerEvent<HTMLDialogElement>,
    dlg: HTMLDialogElement
  ): boolean {
    const rect = dlg.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  }

  return (
    <PilotDialogContext.Provider value={{ openPilotDialog, closePilotDialog }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby="pilot-modal-title"
        closedby="any"
        onPointerDown={(e) => {
          const dlg = dialogRef.current;
          if (!dlg) return;
          pressedOutsideRef.current = isPointerOutside(e, dlg);
        }}
        onPointerUp={(e) => {
          const dlg = dialogRef.current;
          if (!dlg) return;
          if (pressedOutsideRef.current && isPointerOutside(e, dlg)) {
            closePilotDialog();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto max-h-[90dvh] w-[min(94vw,48rem)] overflow-y-auto rounded border border-[#27272A] bg-[#111114] p-0 text-[#FAFAFA]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#27272A] bg-[#18181B] px-5 py-3.5">
          <h1
            id="pilot-modal-title"
            className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FAFAFA]"
          >
            Wishelier Compute · Pilot Access Intake
          </h1>
          <button
            type="button"
            onClick={closePilotDialog}
            aria-label="Close pilot access dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#27272A] bg-[#111114] text-[#A1A1AA] transition-colors duration-150 hover:border-[#52525B] hover:text-[#FAFAFA]"
          >
            <X aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {open ? (
            <PilotAccessForm
              key={`${dialogOptions.region ?? "DEL-NCR-01"}-${dialogOptions.workloadType ?? ""}`}
              initialRegion={dialogOptions.region ?? "DEL-NCR-01"}
              initialWorkloadType={dialogOptions.workloadType ?? ""}
              endpointConfiguredHint={endpointConfiguredHint}
              compact
            />
          ) : null}
        </div>
      </dialog>
    </PilotDialogContext.Provider>
  );
}
