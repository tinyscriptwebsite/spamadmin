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

export const calculateGrowth = (current, previous) => {
  if (!previous) return "0";

  const change = ((current - previous) / Math.abs(previous)) * 100;
  const sign = change >= 0 ? "+" : ""; // Add "+" for positive growth
  return `${sign}${change.toFixed(0)}`;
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

export const filterByStatuse = (statuses, list) => {
  return list?.filter((order) => statuses.includes(order.status));
};

export const deliveredStatuses = [
  EOrderStatus.DELIVERED_DELAYED,
  EOrderStatus.DELIVERED_ON_TIME,
  EOrderStatus.DELIVERED_ROLL_OVER,
  EOrderStatus.DELIVERED_COLLECTION,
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
  list?.reduce((total, order) => total + (order[key] || 0), 0);

export const growthColor = (growth) => {
  return String(growth)?.startsWith("-") ? "text-red-1" : "text-green-1";
};

export const calculatePackageDistribution = (totalWeightInGrams = 0, from) => {
  const packages = [
    { name: "$500", cost: 500, weight: 6.3 },
    { name: "$300", cost: 300, weight: 3.2 },
    { name: "$100", cost: 100, weight: 0.9 },
    { name: "$50", cost: 50, weight: 0.4 },
  ];

  let remainingWeight = totalWeightInGrams || 0;
  const result = [];

  for (const pkg of packages) {
    if (from === "create") {
      if (totalWeightInGrams >= pkg.weight) {
        const count = Math.floor(remainingWeight / pkg.weight);
        let usedWeight = parseFloat((count * pkg.weight).toFixed(4));
        const totalValue = count * pkg.cost;
        result.push({
          name: pkg.name,
          costPerPackage: pkg.cost,
          value: pkg.weight,
          packagesUsed: count,
          totalWeightUsed: usedWeight,
          totalValue: totalValue,
        });
        remainingWeight -= usedWeight;
      }
    } else {
      const count = Math.floor(remainingWeight / pkg.weight);
      let usedWeight = parseFloat((count * pkg.weight).toFixed(4));
      const totalValue = count * pkg.cost;
      result.push({
        name: pkg.name,
        costPerPackage: pkg.cost,
        value: pkg.weight,
        packagesUsed: count,
        totalWeightUsed: usedWeight,
        totalValue: totalValue,
      });
      remainingWeight -= usedWeight;
    }
  }
  result.push({
    name: "Left Over",
    value: parseFloat(remainingWeight.toFixed(4)),
    enabled: false,
  });

  return { result, remainingWeight: parseFloat(remainingWeight.toFixed(4)) };
};

export const fixedQuantity = (num) => Number(num / 1000).toFixed(2);
export const fixed4Quantity = (num) => Number(num / 1000).toFixed(4);

export const formatWeight = (weight) => {
  if (weight < 1000) {
    return Number(weight).toFixed(2) + "gm";
  } else {
    return (Number(weight) / 1000).toFixed(4) + "kg";
  }
};

export const productName = (products) => {
  return products?.map((p) => p.name).join(", ") || "Collection";
};

export const formatTime = (time, format) => {
  if (format) {
    return moment(time).format(format);
  }
  return moment(time).format("hh:mm:ss A");
};

export const getPriority = (status) => {
  const priority = ["PROGRESS", "PENDING", "DELIVERED", "CANCELLED"];
  const upperStatus = status.toUpperCase();
  for (let i = 0; i < priority.length; i++) {
    if (upperStatus.includes(priority[i])) return i;
  }
  return priority.length;
};
