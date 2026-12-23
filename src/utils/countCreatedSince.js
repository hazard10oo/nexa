export function countCreatedSince(items, days) {
  const limit = new Date(Date.now() - days * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  return items.filter((item) => item.createdAt >= limit).length;
}
