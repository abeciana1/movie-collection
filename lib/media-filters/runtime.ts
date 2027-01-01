export const formatRuntime = (runtime: number | null): string | null => {
  if (runtime === null || runtime <= 0) return null;
  if (runtime < 60) return `${runtime} min`;
  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;
  return `${hours}h ${minutes}min`;
}