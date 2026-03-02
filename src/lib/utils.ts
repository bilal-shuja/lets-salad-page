/**
 * Merge class names with optional conditional classes.
 * Use for composing Tailwind/glassmorphism classes.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
