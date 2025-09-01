import moment from "moment";
import { EOrderStatus } from "./tyeps";

function formatDate(dateStr) {
  const date = new Date(dateStr);
  const options = { day: "2-digit", month: "long", year: "numeric" };
  return date.toLocaleDateString("en-GB", options); // "16 May 2025"
}

export const calculateLateTime = (minute) => {
  const hours = Math.floor(minute / 60);
  const minutes = minute % 60;

  let result = "";
  if (hours > 0) result += `${hours}h `;
  if (minutes > 0 || hours === 0)
    result += `${minutes === 0 ? 1 : minutes} min`;
  return result.trim();
};

export const isDelayed = (order) => {
  if (order?.startingDelay + order?.ETADelay > 0) {
    if (order.status.includes("DELIVERED") || order.status.includes("PROGRESS"))
      return true;
  } else if (
    order?.status?.includes("PENDING") ||
    order?.status === "RESCHEDULED"
  ) {
    if (order?.driver?.blinkingDate) {
      const diffInMinutes = Math.floor(
        (new Date().getTime() - new Date(order.driver.blinkingDate).getTime()) /
          60000
      );
      if (diffInMinutes <= 0 || diffInMinutes === 0) return false;
      return true;
    }
  }
  return false;
};

export const formatDelay = (item, items) => {
  if (!item) return "";
  if (item.startingDelay + item.ETADelay > 0) {
    if (item.status.includes("DELIVERED") || item.status.includes("PROGRESS")) {
      return calculateLateTime(item.ETADelay);
    }
  } else if (item.status.includes("PENDING") || item.status === "RESCHEDULED") {
    const inProgress = items.find(
      (order) =>
        order.status.includes("PROGRESS") &&
        order.driver._id === item.driver._id
    );
    if (inProgress) {
      return calculateLateTime(inProgress?.ETADelay);
    } else if (item?.driver?.blinkingDate) {
      const diffMs =
        new Date().getTime() - new Date(item?.driver?.blinkingDate).getTime();
      if (diffMs <= 0) return "";
      const totalMinutes = Math.floor(diffMs / 60000);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      let result = "";
      if (hours > 0) result += `${hours} hr `;
      if (minutes > 0) result += `${minutes} min`;
      return result.trim();
    }
    return "";
  }
  return ""; // fallback
};

export const redColor = "#FF0000";
export const blueColor = "#0000ff";
export const greenColor = "#008000";
export const yellowColor = "#FFA500";
export const purpleColor = "#800080";
export const greyColor = "#787878";
export const cyanColor = "#17bcb9";

export function groupArrayByDate(array) {
  const grouped = {};
  array.forEach((data) => {
    const date = formatDate(
      data.status === "RESCHEDULED"
        ? new Date(data.deliveryDate)
        : data?.status?.includes("DELIVERED")
        ? new Date(data?.deliveredAt)
        : new Date(data?.createdAt)
    );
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
  EOrderStatus.RESCHEDULED,
];

export const requestsStatuses = [EOrderStatus.RESCHEDULE_REQUEST];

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
  if (!time) return "-";
  if (format) {
    return moment(time).format(format);
  }
  return moment(time).format("hh:mm:ss A");
};

// Utility function to convert UTC date to local date string (YYYY-MM-DD)
export const utcToLocalDateString = (utcDate) => {
  if (!utcDate) return null;
  const localDate = new Date(utcDate);
  return (
    localDate.getFullYear() +
    "-" +
    String(localDate.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(localDate.getDate()).padStart(2, "0")
  );
};

// Utility function to convert UTC date to local time string (HH:MM)
export const utcToLocalTimeString = (utcDate) => {
  if (!utcDate) return null;
  const localDate = new Date(utcDate);
  return (
    String(localDate.getHours()).padStart(2, "0") +
    ":" +
    String(localDate.getMinutes()).padStart(2, "0")
  );
};

// Utility function to convert local date and time to UTC ISO string
export const localToUtcISOString = (dateString, timeString) => {
  if (!dateString || !timeString) return null;
  // Create a local date object
  const localDateTime = new Date(`${dateString}T${timeString}`);
  // Convert to UTC ISO string
  return localDateTime.toISOString();
};

// Utility function to format UTC date for display in local timezone
export const formatUtcToLocal = (utcDate, format = "hh:mm:ss A") => {
  if (!utcDate) return "-";
  const localDate = new Date(utcDate);
  return moment(localDate).format(format);
};

export const getPriority = (status) => {
  const priority = [
    "PROGRESS",
    "PENDING",
    "RESCHEDULED",
    "DELIVERED",
    "CANCELLED",
  ];
  const upperStatus = status.toUpperCase();
  for (let i = 0; i < priority.length; i++) {
    if (upperStatus.includes(priority[i])) return i;
  }
  return priority.length;
};

export const getStatusColor = (status) => {
  if (status.includes("DELIVERED")) return greenColor;
  else if (status.includes("PROGRESS")) return yellowColor;
  else if (status.includes("PENDING") || status.includes("QUEUE"))
    return blueColor;
  else if (status.includes("CANCELLED")) return redColor;
  else if (status.includes("RESCHEDULE_REQUEST")) return purpleColor;
  else if (status.includes("RESCHEDULED")) return cyanColor;
  return blueColor; // Changed from greyColor to blueColor to match getMarkerIconByStatus
};

export const iconSelector = (status, bearing) => {
  if (status) {
    if (status?.includes("IN_PROGRESS"))
      return `<svg width = "50" height = "50" viewBox = "0 0 39 39" fill = "none" xmlns = "http://www.w3.org/2000/svg" >
              <g transform="rotate(${bearing}, 15, 20)">
                <path d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z" fill="#FFA400" />
                <path d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z" fill="#FFE04A" />
                <path d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z" fill="#FFA400" />
                <path d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z" fill="#E9E8D8" />
                <path d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z" fill="#FFA400" />
                <path d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z" fill="#E9E8D8" />
                <path d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z" fill="#45474A" />
                <path d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z" fill="#45474A" />
                <path d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z" fill="#45474A" />
                <path d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z" fill="#45474A" />
                <path d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z" fill="#45474A" />
                <path d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z" fill="#45474A" />
                <path d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z" fill="#45474A" />
                <path d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z" fill="#45474A" />
              </g>
</svg>
              `;
    else if (status?.includes("CANCELLED"))
      return `<svg width = "50" height = "50" viewBox = "0 0 39 39" fill = "none" xmlns = "http://www.w3.org/2000/svg" >
              <g transform="rotate(${bearing}, 15, 20)">
                <path
                  d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z"
                  fill="#d32d2d" />
                <path
                  d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z"
                  fill="#e85454" />
                <path
                  d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z"
                  fill="#d32d2d" />
                <path
                  d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z"
                  fill="#d32d2d" />
                <path
                  d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z"
                  fill="#45474A" />
                <path
                  d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z"
                  fill="#45474A" />
                <path
                  d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z"
                  fill="#45474A" />
                <path
                  d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z"
                  fill="#45474A" />
                <path d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z" fill="#45474A" />
                <path d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z" fill="#45474A" />
                <path d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z" fill="#45474A" />
                <path d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z" fill="#45474A" />
              </g>
</svg>
              `;
    else if (status?.includes("DELIVERED"))
      return `<svg width = "50" height = "50" viewBox = "0 0 39 39" fill = "none" xmlns = "http://www.w3.org/2000/svg" >
              <g transform="rotate(${bearing}, 15, 20)">
                <path
                  d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z"
                  fill="#15da57" />
                <path
                  d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z"
                  fill="#7be69f" />
                <path
                  d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z"
                  fill="#15da57" />
                <path
                  d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z"
                  fill="#15da57" />
                <path
                  d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z"
                  fill="#45474A" />
                <path
                  d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z"
                  fill="#45474A" />
                <path
                  d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z"
                  fill="#45474A" />
                <path
                  d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z"
                  fill="#45474A" />
                <path d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z" fill="#45474A" />
                <path d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z" fill="#45474A" />
                <path d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z" fill="#45474A" />
                <path d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z" fill="#45474A" />
              </g>
</svg>
              `;
    else
      return `<svg width="50" height="50" viewBox="0 0 39 39" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(${bearing}, 15, 20)">
        <path
            d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z"
            fill="#0952e3" />
        <path
            d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z"
            fill="#0066FF" />
        <path
            d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z"
            fill="#0952e3" />
        <path
            d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z"
            fill="#E9E8D8" />
        <path
            d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z"
            fill="#0952e3" />
        <path
            d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z"
            fill="#E9E8D8" />
        <path
            d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z"
            fill="#45474A" />
        <path
            d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z"
            fill="#45474A" />
        <path
            d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z"
            fill="#45474A" />
        <path
            d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z"
            fill="#45474A" />
        <path
            d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z"
            fill="#45474A" />
        <path
            d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z"
            fill="#45474A" />
        <path
            d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z"
            fill="#45474A" />
        <path
            d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z"
            fill="#45474A" />
    </g>
</svg>`;
  }
  return `<svg z-index = "1000" width = "50" height = "50" viewBox = "0 0 39 39" fill = "none" xmlns = "http://www.w3.org/2000/svg" >
              <g transform="rotate(${bearing}, 15, 20)">
                <path
                  d="M22.8391 7.64011C22.6949 6.69824 21.8475 5.9092 20.6769 5.63486C19.3501 5.32385 17.3934 5 14.9994 5C12.6053 5 10.6486 5.32385 9.32178 5.63486C8.1512 5.9092 7.30382 6.69824 7.15962 7.64011C6.86972 9.53436 6.43066 13.1765 6.43066 17.858C6.43066 23.1671 7.17359 29.7211 7.53055 32.5637C7.64015 33.4364 8.49032 34.1449 9.60589 34.2876C10.9097 34.4544 12.8011 34.6293 14.9992 34.6293C17.197 34.6293 19.0886 34.4543 20.3924 34.2876C21.5078 34.1449 22.3581 33.4362 22.4678 32.5637C22.8247 29.7209 23.5676 23.1671 23.5676 17.858C23.5679 13.1763 23.1288 9.53419 22.8391 7.64011Z"
                  fill="#2e2e2e" />
                <path
                  d="M22.5857 8.03508C22.4462 7.1237 21.6264 6.36034 20.4936 6.09483C19.2098 5.79398 17.3167 5.48047 15.0002 5.48047C12.6837 5.48047 10.7906 5.79382 9.5068 6.09483C8.37403 6.36034 7.55417 7.1237 7.4147 8.03508C7.13424 9.86782 8.5941 12.5298 8.5941 17.0596C8.5941 22.1967 8.8666 26.3975 9.21195 29.148C9.3179 29.9924 8.70262 33.6805 9.78188 33.8185C11.0434 33.9799 12.8735 34.1492 15.0002 34.1492C17.1269 34.1492 18.957 33.9799 20.2185 33.8185C21.2978 33.6805 20.6823 29.9924 20.7885 29.148C21.1338 26.3974 21.4063 22.1965 21.4063 17.0596C21.4063 12.5298 22.866 9.86782 22.5857 8.03508Z"
                  fill="#363333" />
                <path
                  d="M6.79182 14.5034C6.79182 14.5034 5.58985 14.5293 5.05474 15.0789C4.91376 15.2238 5.06334 15.4291 5.29565 15.4078L6.79182 15.2705V14.5034Z"
                  fill="#2e2e2e" />
                <path
                  d="M11.7034 5.38818C10.7742 5.50719 9.97236 5.66236 9.32249 5.81453C8.8426 5.92704 8.41838 6.12704 8.07324 6.38772C8.09645 6.45373 8.15577 6.51607 8.23872 6.5399C8.41838 6.59174 8.61566 6.52706 8.78888 6.46356C9.70588 6.12788 10.6229 5.7922 11.5399 5.45652C11.5945 5.43669 11.6512 5.41435 11.7034 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M23.208 14.5034C23.208 14.5034 24.41 14.5293 24.9453 15.0789C25.0863 15.2238 24.9367 15.4291 24.7044 15.4078L23.2082 15.2705L23.208 14.5034Z"
                  fill="#2e2e2e" />
                <path
                  d="M18.2969 5.38818C19.2261 5.50719 20.0279 5.66236 20.6778 5.81453C21.1577 5.92704 21.5819 6.12704 21.9271 6.38772C21.9038 6.45373 21.8445 6.51607 21.7616 6.5399C21.5819 6.59174 21.3846 6.52706 21.2114 6.46356C20.2944 6.12788 19.3774 5.7922 18.4604 5.45652C18.4058 5.43669 18.3491 5.41435 18.2969 5.38818Z"
                  fill="#E9E8D8" />
                <path
                  d="M9.21191 29.1479V33.4376C9.21191 33.7861 9.53921 34.0812 9.98278 34.1362C11.7527 34.3555 15 34.39 15 34.39C15 34.39 18.2472 34.3555 20.0171 34.1362C20.4609 34.0812 20.788 33.786 20.788 33.4376V29.1479H9.21191Z"
                  fill="#45474A" />
                <path
                  d="M15.0003 8.47412C10.3964 8.47412 7.77051 10.6704 7.77051 10.6704L8.59424 17.0595C8.59424 17.0595 11.3663 15.8716 15.0003 15.8716C18.6344 15.8716 21.4065 17.0595 21.4065 17.0595L22.2302 10.6704C22.2302 10.6704 19.6043 8.47412 15.0003 8.47412Z"
                  fill="#45474A" />
                <path
                  d="M8.1411 28.0842C8.12542 26.5401 8.10629 24.7832 8.08458 23.1473C7.66466 22.9835 7.23549 22.833 6.80762 22.6812C6.865 24.6519 7.07152 26.5185 7.3077 28.0844H8.1411V28.0842Z"
                  fill="#45474A" />
                <path
                  d="M7.37988 28.5437C7.75919 30.9124 8.18255 32.4843 8.18255 32.4843C8.18255 32.4843 8.1688 30.7781 8.14645 28.5146C7.89114 28.5278 7.63562 28.5372 7.37988 28.5437Z"
                  fill="#45474A" />
                <path d="M8.07648 22.5001C8.04575 20.2748 8.01094 18.3723 7.97612 17.6986C7.87318 15.702 7.15239 12.188 7.15239 12.188C7.15239 12.188 6.79199 15.8988 6.79199 21.6119C6.79199 21.6199 6.79199 21.6279 6.79199 21.6359C7.20354 21.9382 7.63335 22.2254 8.07648 22.5001Z" fill="#45474A" />
                <path d="M21.8584 28.0842C21.8741 26.5401 21.8932 24.7832 21.9149 23.1473C22.3348 22.9835 22.764 22.833 23.1919 22.6812C23.1345 24.6519 22.928 26.5185 22.6918 28.0844H21.8584V28.0842Z" fill="#45474A" />
                <path d="M22.6201 28.5437C22.2407 30.9124 21.8174 32.4843 21.8174 32.4843C21.8174 32.4843 21.8311 30.7781 21.8537 28.5146C22.1088 28.5278 22.3643 28.5372 22.6201 28.5437Z" fill="#45474A" />
                <path d="M21.9238 22.5001C21.9546 20.2748 21.9894 18.3723 22.0242 17.6986C22.1271 15.702 22.8479 12.188 22.8479 12.188C22.8479 12.188 23.2083 15.8988 23.2083 21.6119C23.2083 21.6199 23.2083 21.6279 23.2083 21.6359C22.7968 21.9382 22.367 22.2254 21.9238 22.5001Z" fill="#45474A" />
              </g>
</svg> `;
};

export const getMarkerIconByStatus = (status) => {
  // Handle edge cases where status might be null, undefined, or empty
  if (!status || typeof status !== "string" || status.trim() === "") {
    status = "QUEUE"; // Default to QUEUE for invalid statuses
  }

  let fillColor = blueColor; // Default color for QUEUE, PENDING, RESCHEDULE

  if (status.includes("PROGRESS")) {
    fillColor = yellowColor;
  } else if (status.includes("DELIVERED")) {
    fillColor = greenColor;
  } else if (status.includes("CANCELLED")) {
    fillColor = redColor;
  } else if (status.includes("QUEUE") || status.includes("PENDING")) {
    fillColor = blueColor;
  } else if (status.includes("RESCHEDULE_REQUEST")) {
    fillColor = purpleColor;
  } else if (status.includes("RESCHEDULED")) {
    fillColor = cyanColor;
  }
  const svg = `<svg width="24" height="32" viewBox="0 0 24 32" xmlns="http://www.w3.org/2000/svg">
<path d="M11.9814 0.5C15.0394 0.5 17.9961 1.75026 20.167 3.95117H20.168C22.1424 5.95052 23.1571 8.1719 23.4258 10.4688V10.4697C23.6937 12.7533 23.2167 15.0651 22.2842 17.2588V17.2598C21.3581 19.4431 19.1318 22.8471 17.1074 25.7393C16.1007 27.1776 15.1524 28.4772 14.4561 29.417C14.1081 29.8866 13.8228 30.2663 13.625 30.5283C13.5261 30.6593 13.4488 30.7613 13.3965 30.8301C13.3878 30.8415 13.3794 30.8517 13.3721 30.8613C13.3431 30.8791 13.3065 30.9023 13.2637 30.9277C13.1487 30.9961 12.9908 31.086 12.8193 31.1758C12.6463 31.2664 12.467 31.3522 12.3066 31.4141C12.132 31.4815 12.0325 31.5 12 31.5C11.9675 31.5 11.868 31.4815 11.6934 31.4141C11.533 31.3522 11.3537 31.2664 11.1807 31.1758C11.0092 31.086 10.8513 30.9961 10.7363 30.9277C10.6862 30.8979 10.644 30.8725 10.6133 30.8535C7.48244 27.3407 3.57931 21.653 1.71387 17.2598C0.78272 15.0661 0.306604 12.7534 0.573242 10.4678C0.841857 8.17255 1.8565 5.95217 3.83105 3.95117L3.83203 3.95215C6.0135 1.74689 8.92347 0.500043 11.9814 0.5Z" fill="${fillColor}" stroke="none"/>
</svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
};

export class CustomMarker extends google.maps.OverlayView {
  constructor(position, items, map, onClickCallback = null) {
    super();
    this.position = position;
    this.items = items || [];
    this.map = map;
    this.div = null;
    this.totalspan = null;
    this.childSpans = []; // Track child spans for cleanup
    this.onClickCallback = onClickCallback; // Store the click callback
    this.setMap(map);
  }

  onAdd() {
    this.div = document.createElement("div");
    this.div.className = "circular-label-cluster";

    // Create center circle with total count or order ID
    this.totalspan = document.createElement("div");
    const p = document.createElement("p");

    // If there's only one item, show the order ID, otherwise show the count
    if (this.items.length === 1) {
      const item = this.items[0];
      const orderId = item.orderId || item._id || item.order || "1";
      p.innerText = `#${orderId}`;
    } else {
      p.innerText = this.items.length;
    }

    p.style.color = "white";
    p.style.margin = "0";
    p.style.fontSize = "9px";

    this.totalspan.style.display = "flex";
    this.totalspan.style.justifyContent = "center";
    this.totalspan.style.alignItems = "center";
    this.totalspan.style.position = "absolute";
    this.totalspan.style.left = "50%";
    this.totalspan.style.top = "46%";
    this.totalspan.style.transform = "translate(-50%, -130%)";

    // Make the marker bigger if there's only one item
    if (this.items.length === 1) {
      this.totalspan.style.width = "32px";
      this.totalspan.style.height = "32px";
      p.style.fontSize = "12px";
    } else {
      this.totalspan.style.width = "22px";
      this.totalspan.style.height = "22px";
      p.style.fontSize = "9px";
    }
    this.totalspan.style.backgroundColor = getStatusColor(
      this.items.length > 0 ? this.items[this.items.length - 1].status : "QUEUE"
    );
    this.totalspan.style.borderRadius = "50%";
    this.totalspan.style.cursor = "pointer"; // Add cursor pointer for clickable indication
    this.totalspan.style.transition = "all 0.2s ease";
    this.totalspan.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.2)";

    // Add hover effects
    this.totalspan.addEventListener("mouseenter", () => {
      this.totalspan.style.transform = "translate(-50%, -130%) scale(1.1)";
      this.totalspan.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.3)";
      this.totalspan.style.zIndex = "1000";
    });

    this.totalspan.addEventListener("mouseleave", () => {
      this.totalspan.style.transform = "translate(-50%, -130%) scale(1)";
      this.totalspan.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.2)";
      this.totalspan.style.zIndex = "auto";
    });

    this.totalspan.appendChild(p);
    this.div.appendChild(this.totalspan);

    // Add click event listener to the center circle
    if (this.onClickCallback) {
      this.totalspan.addEventListener("click", (e) => {
        e.stopPropagation();
        this.onClickCallback(this.items, null); // null indicates center circle click (no specific item)
      });
    }

    // Only create child spans if there are multiple items
    if (this.items.length > 1) {
      const radius = 28;
      const angleStep = (2 * Math.PI) / this.items.length;

      this.items.forEach((item, i) => {
        const angle = i * angleStep;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const span = document.createElement("span");
        span.className = "label-circle";
        span.innerText = `#${item.orderId || item._id || i + 1}`;

        span.style.position = "absolute";
        span.style.left = `${60 + x}px`;
        span.style.backgroundColor = getStatusColor(item.status || "QUEUE");
        span.style.top = `${60 + y}px`;
        span.style.cursor = "pointer"; // Add cursor pointer for clickable indication
        span.style.transition = "all 0.2s ease";
        span.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.2)";

        // Add hover effects for child circles
        span.addEventListener("mouseenter", () => {
          span.style.transform = "translate(-50%, -135%) scale(1.1)";
          span.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.3)";
          span.style.zIndex = "1000";
        });

        span.addEventListener("mouseleave", () => {
          span.style.transform = "translate(-50%, -135%) scale(1)";
          span.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.2)";
          span.style.zIndex = "auto";
        });

        // Add click event listener to child circles
        if (this.onClickCallback) {
          span.addEventListener("click", (e) => {
            e.stopPropagation();
            this.onClickCallback(this.items, item._id); // Pass items array and specific item ID
          });
        }

        this.div.appendChild(span);
        this.childSpans.push(span); // Track for cleanup
      });
    }
    const panes = this.getPanes();
    if (panes && panes.overlayMouseTarget) {
      panes.overlayMouseTarget.appendChild(this.div);
    }
  }

  // Optimized method to update the color
  updateColor() {
    if (this.totalspan && this.items) {
      const newColor = getStatusColor(
        this.items.length > 0
          ? this.items[this.items.length - 1].status
          : "QUEUE"
      );
      this.totalspan.style.backgroundColor = newColor;
    }
  }

  // Method to update items and refresh the marker
  updateItems(newItems) {
    this.items = newItems || [];

    // If there are no items left, remove the marker completely
    if (this.items.length === 0) {
      this.remove();
      return;
    }

    // Update center circle count or order ID and size
    if (this.totalspan) {
      const p = this.totalspan.querySelector("p");
      if (p) {
        // If there's only one item, show the order ID, otherwise show the count
        if (this.items.length === 1) {
          const item = this.items[0];
          const orderId = item.orderId || item._id || item.order || "1";
          p.innerText = `#${orderId}`;
          // Make the marker bigger for single item
          this.totalspan.style.width = "32px";
          this.totalspan.style.height = "32px";
          p.style.fontSize = "12px";
        } else {
          p.innerText = this.items.length;
          // Normal size for multiple items
          this.totalspan.style.width = "22px";
          this.totalspan.style.height = "22px";
          p.style.fontSize = "9px";
        }
      }
    }

    // Update color
    this.updateColor();

    // Update child spans if needed
    this.updateChildSpans();
  }

  // Helper method to update child spans
  updateChildSpans() {
    // Remove existing child spans
    this.childSpans.forEach((span) => {
      if (span && span.parentNode) {
        span.parentNode.removeChild(span);
      }
    });
    this.childSpans = [];

    // Create new child spans if there are multiple items
    if (this.items.length > 1 && this.div) {
      const radius = 34;
      const angleStep = (2 * Math.PI) / this.items.length;

      this.items.forEach((item, i) => {
        const angle = i * angleStep;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const span = document.createElement("span");
        span.className = "label-circle";
        span.innerText = `#${item.orderId || item._id || i + 1}`;

        span.style.position = "absolute";
        span.style.left = `${60 + x}px`;
        span.style.backgroundColor = getStatusColor(item.status || "QUEUE");
        span.style.top = `${60 + y}px`;
        span.style.cursor = "pointer"; // Add cursor pointer for clickable indication
        span.style.transition = "all 0.2s ease";
        span.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.2)";

        // Add hover effects for child circles
        span.addEventListener("mouseenter", () => {
          span.style.transform = "translate(-50%, -135%) scale(1.1)";
          span.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.3)";
          span.style.zIndex = "1000";
        });

        span.addEventListener("mouseleave", () => {
          span.style.transform = "translate(-50%, -135%) scale(1)";
          span.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.2)";
          span.style.zIndex = "auto";
        });

        // Add click event listener to child circles
        if (this.onClickCallback) {
          span.addEventListener("click", (e) => {
            e.stopPropagation();
            this.onClickCallback(this.items, item._id); // Pass items array and specific item ID
          });
        }

        this.div.appendChild(span);
        this.childSpans.push(span);
      });
    }
  }

  draw() {
    if (!this.div) return;

    const projection = this.getProjection();
    if (!projection) return;

    const point = projection.fromLatLngToDivPixel(
      new google.maps.LatLng(this.position.lat, this.position.lng)
    );

    if (point) {
      this.div.style.left = `${point.x}px`;
      this.div.style.top = `${point.y}px`;
    }
  }

  onRemove() {
    // Clean up child spans
    this.childSpans.forEach((span) => {
      if (span && span.parentNode) {
        try {
          span.parentNode.removeChild(span);
        } catch (e) {
          console.warn("CustomMarker: Error removing child span:", e);
        }
      }
    });
    this.childSpans = [];

    // Remove main div with multiple fallback methods
    if (this.div) {
      try {
        // Method 1: Standard removal
        if (this.div.parentNode) {
          this.div.parentNode.removeChild(this.div);
        }
        // Method 2: Force removal by setting innerHTML
        else if (this.div.innerHTML) {
          this.div.innerHTML = "";
        }
        // Method 3: Hide the element
        else {
          this.div.style.display = "none";
          this.div.style.visibility = "hidden";
        }
      } catch (e) {
        console.warn("CustomMarker: Error removing main div:", e);
        // Final fallback: try to hide it
        try {
          this.div.style.display = "none";
          this.div.style.visibility = "hidden";
          this.div.style.opacity = "0";
        } catch (e2) {
          console.error("CustomMarker: Failed to hide main div:", e2);
        }
      }
    }

    this.div = null;
    this.totalspan = null;
  }

  remove() {
    try {
      // Call onRemove to properly clean up DOM elements
      this.onRemove();

      // Then remove from map
      this.setMap(null);
    } catch (e) {
      console.error("CustomMarker: Error during removal:", e);

      // Emergency cleanup
      try {
        this.setMap(null);
        if (this.div) {
          this.div.style.display = "none";
          this.div.style.visibility = "hidden";
        }
      } catch (e2) {
        console.error("CustomMarker: Emergency cleanup also failed:", e2);
      }
    }
  }

  // Method to hide the marker without removing it completely
  hide() {
    if (this.div) {
      this.div.style.display = "none";
    }
  }

  // Method to show the marker
  show() {
    if (this.div) {
      this.div.style.display = "block";
    }
  }

  // Emergency cleanup method to force remove DOM elements
  forceCleanup() {
    // Force remove from map
    try {
      this.setMap(null);
    } catch (e) {
      console.warn("CustomMarker: Error in force cleanup setMap:", e);
    }

    // Force hide all elements
    if (this.div) {
      try {
        this.div.style.display = "none";
        this.div.style.visibility = "hidden";
        this.div.style.opacity = "0";
        this.div.style.pointerEvents = "none";
      } catch (e) {
        console.warn("CustomMarker: Error hiding main div:", e);
      }
    }

    // Force hide child spans
    this.childSpans.forEach((span) => {
      if (span) {
        try {
          span.style.display = "none";
          span.style.visibility = "hidden";
          span.style.opacity = "0";
        } catch (e) {
          console.warn("CustomMarker: Error hiding child span:", e);
        }
      }
    });
  }
}

export const calculateDelayInMinutes = (order) => {
  if (!order || !order.expectedDeliveryTime) return 0;

  const expected = new Date(order.expectedDeliveryTime);
  let referenceTime;

  // For delivered delayed orders, use deliveredAt time
  if (order.status === "DELIVERED_DELAYED" && order.deliveredAt) {
    referenceTime = new Date(order.deliveredAt);
  } else {
    // For pending delayed orders, use current time
    referenceTime = new Date();
  }

  const diffMs = referenceTime - expected;
  if (diffMs <= 0) return 0;

  // Return delay in minutes
  return Math.floor(diffMs / 60000);
};

// Utility function to convert local date range to UTC for backend filtering
export const localDateRangeToUtc = (startDate, endDate) => {
  if (!startDate || !endDate) return { start: null, end: null };

  // Create local date objects
  const localStart = new Date(startDate);
  const localEnd = new Date(endDate);

  // Convert to UTC ISO strings for backend filtering
  const utcStart = localStart.toISOString();
  const utcEnd = localEnd.toISOString();

  return { start: utcStart, end: utcEnd };
};

// Utility function to get UTC date range for a specific local date
export const getUtcDateRangeForLocalDate = (
  localDate,
  timezoneOffset = null
) => {
  if (!localDate) return { start: null, end: null };

  // Use provided timezone offset or get from browser
  const offset =
    timezoneOffset !== null ? timezoneOffset : new Date().getTimezoneOffset();

  // Create start of day in local timezone
  const startOfDay = new Date(localDate);
  startOfDay.setHours(0, 0, 0, 0);

  // Create end of day in local timezone
  const endOfDay = new Date(localDate);
  endOfDay.setHours(23, 59, 59, 999);

  // Convert to UTC by adjusting for timezone offset
  const utcStart = new Date(startOfDay.getTime() - offset * 60 * 1000);
  const utcEnd = new Date(endOfDay.getTime() - offset * 60 * 1000);

  return {
    start: utcStart.toISOString(),
    end: utcEnd.toISOString(),
  };
};

// Utility function to check if a UTC date falls within a local date range
export const isUtcDateInLocalRange = (
  utcDate,
  localStartDate,
  localEndDate
) => {
  if (!utcDate || !localStartDate || !localEndDate) return false;

  const utcDateTime = new Date(utcDate);
  const localStart = new Date(localStartDate);
  const localEnd = new Date(localEndDate);

  // Set time to start and end of day
  localStart.setHours(0, 0, 0, 0);
  localEnd.setHours(23, 59, 59, 999);

  // Convert local range to UTC for comparison
  const utcRange = localDateRangeToUtc(localStart, localEnd);
  const rangeStart = new Date(utcRange.start);
  const rangeEnd = new Date(utcRange.end);

  return utcDateTime >= rangeStart && utcDateTime <= rangeEnd;
};

export const getDeliveryBadgeIcon = (status) => {
  let clr = "#00B159";
  let bg = "#CEF1E0";
  if (status.includes("DELIVERED")) {
    bg = "#cef1e0";
    clr = "#00b159";
  } else if (status.includes("PENDING")) {
    bg = "#e3eeff";
    clr = "#0066ff";
  } else if (status.includes("RESCHEDULED")) {
    bg = "#dafffe";
    clr = "#17bcb9";
  } else if (status.includes("RESCHEDULE_REQUEST")) {
    bg = "#f9dffe";
    clr = "#9c27b0";
  } else if (status.includes("PROGRESS")) {
    bg = "#f5ffba";
    clr = "#FFA500";
  } else if (status.includes("CANCELLED")) {
    bg = "#feeceb";
    clr = "#f44336";
  }
  const badgeIcon = `<svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="36" height="36" rx="18" fill="${bg}" />
    <g clip-path="url(#clip0_2037_54675)">
        <path
            d="M20.25 22.5H12C11.2044 22.5 10.4413 22.1839 9.87868 21.6213C9.31607 21.0587 9 20.2956 9 19.5V13.5C9 12.5054 9.39509 11.5516 10.0983 10.8483C10.8016 10.1451 11.7554 9.75 12.75 9.75H16.5C16.9925 9.75 17.4801 9.847 17.9351 10.0355C18.39 10.2239 18.8034 10.5001 19.1517 10.8483C19.4999 11.1966 19.7761 11.61 19.9645 12.0649C20.153 12.5199 20.25 13.0075 20.25 13.5V22.5ZM27 17.25V16.5C27 16.0075 26.903 15.5199 26.7145 15.0649C26.5261 14.61 26.2499 14.1966 25.9016 13.8483C25.5534 13.5001 25.14 13.2239 24.6851 13.0355C24.2301 12.847 23.7425 12.75 23.25 12.75H21.75V17.25H27ZM21.75 18.75V22.5H24C24.7956 22.5 25.5587 22.1839 26.1213 21.6213C26.6839 21.0587 27 20.2956 27 19.5V18.75H21.75ZM12.0435 24C12.016 24.1232 12.0014 24.2488 12 24.375C12 24.8723 12.1975 25.3492 12.5492 25.7008C12.9008 26.0525 13.3777 26.25 13.875 26.25C14.3723 26.25 14.8492 26.0525 15.2008 25.7008C15.5525 25.3492 15.75 24.8723 15.75 24.375C15.7486 24.2488 15.734 24.1232 15.7065 24H12.0435ZM20.2935 24C20.266 24.1232 20.2514 24.2488 20.25 24.375C20.25 24.8723 20.4475 25.3492 20.7992 25.7008C21.1508 26.0525 21.6277 26.25 22.125 26.25C22.6223 26.25 23.0992 26.0525 23.4508 25.7008C23.8025 25.3492 24 24.8723 24 24.375C23.9986 24.2488 23.984 24.1232 23.9565 24H20.2935Z"
            fill="${clr}" />
    </g>
    <defs>
        <clipPath id="clip0_2037_54675">
            <rect width="18" height="18" fill="white" transform="translate(9 9)" />
        </clipPath>
    </defs>
</svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(badgeIcon);
};

export const getParcleIcon = (status) => {
  let clr = "#00B159";
  if (status.includes("DELIVERED")) {
    clr = "#00b159";
  } else if (status.includes("PENDING")) {
    clr = "#0066ff";
  } else if (status.includes("RESCHEDULED")) {
    clr = "#17bcb9";
  } else if (status.includes("RESCHEDULE_REQUEST")) {
    clr = "#9c27b0";
  } else if (status.includes("PROGRESS")) {
    clr = "#FFA500";
  } else if (status.includes("CANCELLED")) {
    clr = "#f44336";
  }

  const svg = `
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="40" height="40" rx="20" fill="${clr}" />
    <path
        d="M27.9904 15L19.3302 10L10.6699 15V25L19.3302 30M27.9904 15L19.3302 20.625M27.9904 15V20M19.3302 30V20.625M19.3302 30L21.2046 28.9178M19.3302 20.625L11.2052 15.625M23.0802 17.5L14.9552 12.5M24.3302 26.25L25.5802 27.5L29.3302 23.75"
        stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
};
