const egp = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function formatEGP(value: number): string {
  return `EGP ${egp.format(Math.round(value))}`;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(2)}%`;
}

export function formatRange(min: number, max: number): string {
  return `EGP ${egp.format(Math.round(min))} – ${egp.format(Math.round(max))}`;
}
