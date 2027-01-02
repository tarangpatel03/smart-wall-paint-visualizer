export interface PaintDropLoaderProps {
  label: string;
  className?: string;
}

const DROP_CLASSES = [
  "bg-peach-strip",
  "bg-butter-strip [animation-delay:150ms]",
  "bg-aqua-strip [animation-delay:300ms]",
];

// Three bouncing paint drops with a message, for the big waits.
export const PaintDropLoader = ({
  label,
  className = "",
}: PaintDropLoaderProps) => (
  <div
    role="status"
    className={`flex flex-col items-center justify-center gap-3 text-center ${className}`}
  >
    <span aria-hidden className="flex h-[22px] items-end gap-1.5">
      {DROP_CLASSES.map((dropClassName) => (
        <span
          key={dropClassName}
          className={`size-2.5 -rotate-45 rounded-[50%_50%_50%_2px] animate-drop motion-reduce:animate-none ${dropClassName}`}
        />
      ))}
    </span>
    <b className="text-h5">{label}</b>
  </div>
);
