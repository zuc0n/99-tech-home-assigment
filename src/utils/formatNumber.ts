export function formatNumber(n: number): string {
  if (!isFinite(n)) return "0";
  if (Math.abs(n) >= 1000) return Math.round(n).toLocaleString();
  if (Math.abs(n) >= 1) return (Math.round(n * 100) / 100).toLocaleString();
  return (Math.round(n * 10000) / 10000).toString();
}