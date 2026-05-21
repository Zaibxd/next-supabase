"use client";

interface SubmitButtonProps {
  isPending: boolean;
  text: string;
  loadingText: string;
  gradientFrom?: string;
  gradientTo?: string;
  shadowColor?: string;
}

export function SubmitButton({
  isPending,
  text,
  loadingText,
  gradientFrom = "from-blue-600",
  gradientTo = "to-indigo-600",
  shadowColor = "shadow-blue-500/20",
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={isPending}
      className={`group relative w-full overflow-hidden rounded-2xl px-8 py-4 text-sm font-bold transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed bg-linear-to-r ${gradientFrom} ${gradientTo} text-white shadow-xl ${shadowColor} hover:scale-[1.02]`}
    >
      {isPending ? (
        <div className="flex items-center justify-center gap-2">
          <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span>{loadingText}</span>
        </div>
      ) : (
        <>
          <div className="absolute inset-0 bg-white/20 transition-transform duration-500 -translate-x-full group-hover:translate-x-full skew-x-12" />
          <span className="relative">{text}</span>
        </>
      )}
    </button>
  );
}
