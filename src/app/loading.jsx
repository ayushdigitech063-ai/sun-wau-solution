import Image from "next/image";
import { LoaderIcon } from "@/components/ui/Icons";

export default function Loading() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Loading page"
      className="flex min-h-[70vh] flex-col items-center justify-center bg-background px-4 py-20"
    >
      <div className="flex flex-col items-center gap-5">
        <Image
          src="/images/sunway-logo.jpg"
          alt="Sunway Solution"
          width={180}
          height={72}
          priority
          className="h-16 w-auto object-contain"
        />
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-light-green text-primary shadow-xs">
          <LoaderIcon className="h-6 w-6 animate-[spin_1s_linear_infinite]" />
        </span>
      </div>
    </main>
  );
}
