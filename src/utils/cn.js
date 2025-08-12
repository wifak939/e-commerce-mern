// Utility function to merge class names
// This is a simplified version of clsx/classnames

export function cn(...classes) {
  return classes
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}
