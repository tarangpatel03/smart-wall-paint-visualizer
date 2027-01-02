import { Check, X } from "lucide-react";

export interface ToastProps {
  message: string;
  onUndo?: () => void;
  onDismiss: () => void;
  // Below desktop, sit above a bar stuck to the bottom of the screen.
  isRaised?: boolean;
}

export const Toast = ({
  message,
  onUndo,
  onDismiss,
  isRaised = false,
}: ToastProps) => (
  <div
    role="status"
    className={`fixed inset-x-4 bottom-6 z-50 flex justify-center ${isRaised ? "max-lg:bottom-24" : ""}`}
  >
    <div
      key={message}
      className="flex w-full max-w-[460px] items-center gap-3 rounded-2xl bg-ink px-4 py-3 text-body-sm font-medium text-white shadow-lg enter-toast"
    >
      <Check className="size-4 flex-none text-butter stroke-3" />
      <span>{message}</span>
      {onUndo && (
        <button
          type="button"
          onClick={onUndo}
          className="ml-2 cursor-pointer font-bold text-butter underline underline-offset-[3px] focus-visible:outline-none"
        >
          Undo
        </button>
      )}
      <button
        type="button"
        aria-label="Dismiss"
        onClick={onDismiss}
        className="ml-auto flex cursor-pointer opacity-80 hover:opacity-100 focus-visible:outline-none"
      >
        <X className="size-4 stroke-2" />
      </button>
    </div>
  </div>
);
