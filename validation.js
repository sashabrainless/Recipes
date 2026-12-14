export function normalizeTitle(value) {
  if (typeof value !== 'string') return null;
  const title = value.trim();
  return title.length >= 3 && title.length <= 60
    ? title : null;
}

export function normalizeMinutes(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null;
  if (!Number.isInteger(value)) return null;
  return value >= 0 && value <= 240 ? value : null;
}
