import { cn } from "@/lib/utils";

/**
 * Centered max-width page container with responsive horizontal padding.
 * @param {object} props
 */
export function Container({ children, className }) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16",
        className
      )}
    >
      {children}
    </div>
  );
}
