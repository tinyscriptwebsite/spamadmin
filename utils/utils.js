import { EOrderStatus } from "./tyeps";

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const options = { day: "2-digit", month: "long", year: "numeric" };
  return date.toLocaleDateString("en-GB", options); // "16 May 2025"
}

export function groupArrayByDate(array) {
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

// Helper method to format date to YYYY-MM-DD format
export const formatDateInput = (date) => {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// export const calculateGrowth = (current, previous) => {
//   const diff = current - previous;
//   return diff > 0
//     ? "+" + (Math.abs(diff) * 100).toFixed(0)
//     : diff === 0
//     ? "" + (Math.abs(diff) * 100).toFixed(0)
//     : "-" + (Math.abs(diff) * 100).toFixed(0);
// };

export const calculateGrowth = (current, previous) => {
  if (!previous) return "0%";

  const change = ((current - previous) / Math.abs(previous)) * 100;
  const sign = change >= 0 ? "+" : ""; // Add "+" for positive growth
  return `${sign}${change.toFixed(2)}%`;
};


export function getDateRange(tab) {
  const now = new Date();
  let startDate, endDate, compareStartDate, compareEndDate;

  switch (tab) {
    case "today":
      startDate = new Date(now);
      startDate.setHours(0, 0, 0, 0);
      endDate = new Date(now);
      endDate.setHours(23, 59, 59, 999);

      compareStartDate = new Date(now);
      compareStartDate.setDate(now.getDate() - 1);
      compareStartDate.setHours(0, 0, 0, 0);
      compareEndDate = new Date(now);
      compareEndDate.setDate(now.getDate() - 1);
      compareEndDate.setHours(23, 59, 59, 999);
      break;

    case "thisMonth":
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      endDate.setHours(23, 59, 59, 999);

      compareStartDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      compareEndDate = new Date(now.getFullYear(), now.getMonth(), 0);
      compareEndDate.setHours(23, 59, 59, 999);
      break;

    case "lastMonth":
      startDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      endDate = new Date(now.getFullYear(), now.getMonth(), 0);
      endDate.setHours(23, 59, 59, 999);

      compareStartDate = new Date(now.getFullYear(), now.getMonth() - 2, 1);
      compareEndDate = new Date(now.getFullYear(), now.getMonth() - 1, 0);
      compareEndDate.setHours(23, 59, 59, 999);
      break;

    default:
      startDate = new Date(0);
      endDate = new Date();
  }

  return { startDate, endDate, compareStartDate, compareEndDate };
}

export const filterByStatuse = (statuses, list) =>
  list.filter((order) => statuses.includes(order.status));

export const deliveredStatuses = [
  EOrderStatus.DELIVERED_DELAYED,
  EOrderStatus.DELIVERED_ON_TIME,
  EOrderStatus.DELIVERED_ROLL_OVER,
];
export const pendingStatuses = [
  EOrderStatus.PENDING_COLLECTION,
  EOrderStatus.PENDING_DELAY,
  EOrderStatus.PENDING_ORDER,
  EOrderStatus.PENDING_ROLL_OVER,
];
export const inProgressStatuses = [
  EOrderStatus.IN_PROGRESS_COLLECTION,
  EOrderStatus.IN_PROGRESS_DELAY,
  EOrderStatus.ORDER_IN_PROGRESS,
  EOrderStatus.IN_PROGRESS_ROLL_OVER,
];
export const cancelledStatuses = [
  EOrderStatus.CANCELLED_BY_CLIENT,
  EOrderStatus.CANCELLED_BY_DISPATCHER,
  EOrderStatus.CANCELLED_BY_DRIVER,
  EOrderStatus.CANCELLED_BY_SYSTEM,
];

export const sumByKey = (key, list) =>
  list.reduce((total, order) => total + (order[key] || 0), 0);
