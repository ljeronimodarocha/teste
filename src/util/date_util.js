const MS_PER_DAY = 1000 * 60 * 60 * 24;

export const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth() + 1).toString().padStart(2, "0")}`;
};

export const daysBetween = (start, end) =>
  Math.floor((end.getTime() - start.getTime()) / MS_PER_DAY);
