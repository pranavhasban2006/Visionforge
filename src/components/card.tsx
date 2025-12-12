import { cn } from "@/lib/utils";

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("bg-zinc-900 border border-zinc-700 rounded-2xl p-6 shadow-xl", className)}>
      {children}
    </div>
  );
}
