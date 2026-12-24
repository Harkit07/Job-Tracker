export function computePosition(
  items: { id: string; position: number }[],
  activeId: string,
  overId: string,
): number {
  const sorted = [...items]
    .filter((i) => i.id !== activeId)
    .sort((a, b) => a.position - b.position);

  const overIndex = sorted.findIndex((i) => i.id === overId);
  if (overIndex === -1) {
    const last = sorted[sorted.length - 1];
    return (last?.position ?? 0) + 1000;
  }

  const prev = sorted[overIndex - 1]?.position ?? 0;
  const next = sorted[overIndex]?.position ?? prev + 2000;
  return (prev + next) / 2;
}
