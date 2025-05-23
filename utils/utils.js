function formatDate(dateStr) {
  const date = new Date(dateStr);
  const options = { day: "2-digit", month: "long", year: "numeric" };
  return date.toLocaleDateString("en-GB", options); // "16 May 2025"
}

export function groupArrayByDate(array) {
  console.log(array);
  const grouped = {};
  array.forEach((data) => {
    const date = formatDate(data.createdAt);
    if (!grouped[date]) {
      grouped[date] = [];
    }
    grouped[date].push(data);
  });

  return Object.entries(grouped)
    .sort((a, b) => new Date(b[0]) - new Date(a[0])) // Optional: sort by date descending
    .map(([date, orders]) => ({ date, orders }));
}
