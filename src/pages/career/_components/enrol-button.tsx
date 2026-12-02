import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import { cn } from "@/lib/utils.ts";
import { ENROL_URL } from "../_lib/content.ts";

export default function EnrolButton({ tone = "blue", className }: { tone?: "blue" | "white"; className?: string }) {
  return (
    <Button
      asChild
      size="lg"
      className={cn(
        "h-14 px-9 text-base font-bold tracking-wide rounded-full shadow-xl transition-transform hover:-translate-y-0.5 cursor-pointer",
        tone === "blue"
          ? "bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-blue-900/40"
          : "bg-white hover:bg-[#F0F9FF] text-[#005EB8] shadow-black/20",
        className,
      )}
    >
      <a href={ENROL_URL} target="_blank" rel="noopener noreferrer">
        ENROL NOW <ArrowUpRight className="ml-1 w-5 h-5" />
      </a>
    </Button>
  );
}
