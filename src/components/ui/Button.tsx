import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "outline";
};

export default function Button({ variant = "solid", className, ...props }: Props) {
  return (
    <button
      {...props}
      className={cn(
        "rounded-full px-8 py-4 text-xs uppercase tracking-[0.3em] transition-all duration-500 disabled:opacity-40",
        variant === "solid"
          ? "bg-gold text-ink hover:bg-bone"
          : "border border-gold text-gold hover:bg-gold hover:text-ink",
        className
      )}
    />
  );
}
