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
      return `<svg transform="rotate(${bearing})" width="26" height="38" viewBox="0 0 26 38" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.8706 3.38476C22.6858 2.17723 21.5994 1.16564 20.0986 0.813923C18.3976 0.415192 15.889 0 12.8197 0C9.75039 0 7.2418 0.415192 5.54075 0.813923C4.04 1.16564 2.95362 2.17723 2.76875 3.38476C2.39708 5.81328 1.83418 10.4827 1.83418 16.4846C1.83418 23.2912 2.78666 31.6937 3.2443 35.3381C3.38481 36.4569 4.47477 37.3653 5.90499 37.5482C7.57654 37.7621 10.0014 37.9863 12.8195 37.9863C15.6372 37.9863 18.0623 37.7619 19.7339 37.5482C21.1639 37.3653 22.254 36.4567 22.3946 35.3381C22.8522 31.6935 23.8046 23.2912 23.8046 16.4846C23.805 10.4824 23.2421 5.81306 22.8706 3.38476Z" fill="#B5A924"/>
<path d="M22.5458 3.89113C22.3669 2.72269 21.3159 1.74402 19.8636 1.40363C18.2177 1.01792 15.7906 0.615986 12.8208 0.615986C9.8509 0.615986 7.42384 1.01772 5.77795 1.40363C4.32568 1.74402 3.27458 2.72269 3.09577 3.89113C2.7362 6.24079 4.60782 9.65359 4.60782 15.461C4.60782 22.0471 4.95718 27.4327 5.39993 30.959C5.53577 32.0415 4.74695 36.7699 6.13061 36.9468C7.74795 37.1537 10.0942 37.3708 12.8208 37.3708C15.5473 37.3708 17.8936 37.1537 19.5109 36.9468C20.8946 36.7699 20.1055 32.0415 20.2417 30.959C20.6844 27.4326 21.0337 22.0468 21.0337 15.461C21.0337 9.65359 22.9051 6.24079 22.5458 3.89113Z" fill="#DADD1C"/>
<path d="M2.29721 12.1838C2.29721 12.1838 0.756219 12.2171 0.0701807 12.9217C-0.110563 13.1074 0.0812064 13.3706 0.37904 13.3433L2.29721 13.1673V12.1838Z" fill="#B5A924"/>
<path d="M8.5941 0.497665C7.40282 0.650242 6.37482 0.849178 5.54165 1.04427C4.92641 1.18851 4.38254 1.44492 3.94005 1.77913C3.9698 1.86376 4.04586 1.94368 4.1522 1.97423C4.38253 2.04069 4.63546 1.95777 4.85754 1.87636C6.03318 1.446 7.20884 1.01564 8.38448 0.585281C8.45448 0.559858 8.52718 0.531217 8.5941 0.497665Z" fill="#E9E8D8"/>
<path d="M23.3436 12.1838C23.3436 12.1838 24.8846 12.2171 25.5709 12.9217C25.7517 13.1074 25.5599 13.3706 25.2621 13.3433L23.3439 13.1673L23.3436 12.1838Z" fill="#B5A924"/>
<path d="M17.0473 0.497665C18.2386 0.650242 19.2665 0.849178 20.0997 1.04427C20.715 1.18851 21.2588 1.44492 21.7014 1.77913C21.6715 1.86376 21.5955 1.94368 21.4892 1.97423C21.2588 2.04069 21.0059 1.95777 20.7838 1.87636C19.6082 1.446 18.4326 1.01564 17.2569 0.585281C17.1869 0.559858 17.1142 0.531217 17.0473 0.497665Z" fill="#E9E8D8"/>
<path d="M5.39989 30.9588V36.4585C5.39989 36.9053 5.8195 37.2836 6.38818 37.3541C8.65731 37.6353 12.8205 37.6795 12.8205 37.6795C12.8205 37.6795 16.9836 37.6353 19.2527 37.3541C19.8217 37.2836 20.241 36.9051 20.241 36.4585V30.9588H5.39989Z" fill="#45474A"/>
<path d="M12.8209 4.454C6.91847 4.454 3.55194 7.26974 3.55194 7.26974L4.60801 15.4609C4.60801 15.4609 8.16193 13.9379 12.8209 13.9379C17.48 13.9379 21.034 15.4609 21.034 15.4609L22.09 7.26974C22.09 7.26974 18.7235 4.454 12.8209 4.454Z" fill="#45474A"/>
<path d="M4.02705 29.5951C4.00695 27.6155 3.98242 25.3631 3.95459 23.2658C3.41623 23.0558 2.86601 22.8628 2.31746 22.6682C2.39102 25.1947 2.65579 27.5878 2.95859 29.5954L4.02705 29.5951Z" fill="#45474A"/>
<path d="M3.05113 30.1842C3.53743 33.221 4.0802 35.2363 4.0802 35.2363C4.0802 35.2363 4.06257 33.0489 4.03391 30.1469C3.70659 30.1638 3.379 30.1759 3.05113 30.1842Z" fill="#45474A"/>
<path d="M3.94421 22.436C3.90481 19.5831 3.86018 17.144 3.81554 16.2803C3.68357 13.7205 2.75948 9.21538 2.75948 9.21538C2.75948 9.21538 2.29742 13.9728 2.29742 21.2973C2.29742 21.3076 2.29742 21.3178 2.29742 21.3281C2.82505 21.7156 3.37609 22.0838 3.94421 22.436Z" fill="#45474A"/>
<path d="M21.6133 29.5951C21.6335 27.6155 21.658 25.3631 21.6858 23.2658C22.2241 23.0558 22.7744 22.8628 23.323 22.6682C23.2494 25.1947 22.9846 27.5878 22.6818 29.5954L21.6133 29.5951Z" fill="#45474A"/>
<path d="M22.5899 30.1842C22.1035 33.221 21.5608 35.2363 21.5608 35.2363C21.5608 35.2363 21.5783 33.0489 21.6073 30.1469C21.9344 30.1638 22.2619 30.1759 22.5899 30.1842Z" fill="#45474A"/>
<path d="M21.6972 22.436C21.7367 19.5831 21.7813 17.144 21.8259 16.2803C21.9578 13.7205 22.8819 9.21538 22.8819 9.21538C22.8819 9.21538 23.344 13.9728 23.344 21.2973C23.344 21.3076 23.344 21.3178 23.344 21.3281C22.8164 21.7156 22.2654 22.0838 21.6972 22.436Z" fill="#45474A"/>
</svg>
`;
    else if (status?.includes("CANCELLED"))
      return `<svg transform="rotate(${bearing})" width="26" height="38" viewBox="0 0 26 38" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.8706 3.38476C22.6858 2.17723 21.5993 1.16564 20.0986 0.813923C18.3976 0.415192 15.889 0 12.8197 0C9.75037 0 7.24178 0.415192 5.54073 0.813923C4.03999 1.16564 2.9536 2.17723 2.76873 3.38476C2.39706 5.81328 1.83417 10.4827 1.83417 16.4846C1.83417 23.2912 2.78664 31.6937 3.24428 35.3381C3.3848 36.4569 4.47476 37.3653 5.90498 37.5482C7.57653 37.7621 10.0014 37.9863 12.8195 37.9863C15.6372 37.9863 18.0623 37.7619 19.7338 37.5482C21.1638 37.3653 22.254 36.4567 22.3946 35.3381C22.8522 31.6935 23.8046 23.2912 23.8046 16.4846C23.805 10.4824 23.242 5.81306 22.8706 3.38476Z" fill="#B32828"/>
<path d="M22.5458 3.89113C22.3669 2.72269 21.3159 1.74402 19.8636 1.40363C18.2177 1.01792 15.7907 0.615986 12.8208 0.615986C9.85091 0.615986 7.42386 1.01772 5.77796 1.40363C4.32569 1.74402 3.27459 2.72269 3.09578 3.89113C2.73622 6.24079 4.60783 9.65359 4.60783 15.461C4.60783 22.0471 4.95719 27.4327 5.39995 30.959C5.53578 32.0415 4.74696 36.7699 6.13063 36.9468C7.74796 37.1537 10.0942 37.3708 12.8208 37.3708C15.5473 37.3708 17.8936 37.1537 19.5109 36.9468C20.8946 36.7699 20.1055 32.0415 20.2417 30.959C20.6844 27.4326 21.0337 22.0468 21.0337 15.461C21.0337 9.65359 22.9051 6.24079 22.5458 3.89113Z" fill="#E32929"/>
<path d="M2.29721 12.1838C2.29721 12.1838 0.756219 12.2171 0.0701807 12.9217C-0.110563 13.1074 0.0812064 13.3706 0.37904 13.3433L2.29721 13.1673V12.1838Z" fill="#B32828"/>
<path d="M8.59411 0.497665C7.40283 0.650242 6.37483 0.849178 5.54167 1.04427C4.92642 1.18851 4.38255 1.44492 3.94006 1.77913C3.96982 1.86376 4.04587 1.94368 4.15222 1.97423C4.38255 2.04069 4.63547 1.95777 4.85755 1.87636C6.03319 1.446 7.20886 1.01564 8.3845 0.585281C8.4545 0.559858 8.52719 0.531217 8.59411 0.497665Z" fill="#E9E8D8"/>
<path d="M23.3436 12.1838C23.3436 12.1838 24.8846 12.2171 25.5709 12.9217C25.7517 13.1074 25.5599 13.3706 25.2621 13.3433L23.3439 13.1673L23.3436 12.1838Z" fill="#B32828"/>
<path d="M17.0473 0.497665C18.2386 0.650242 19.2665 0.849178 20.0997 1.04427C20.715 1.18851 21.2588 1.44492 21.7014 1.77913C21.6715 1.86376 21.5955 1.94368 21.4892 1.97423C21.2588 2.04069 21.0059 1.95777 20.7838 1.87636C19.6082 1.446 18.4326 1.01564 17.2569 0.585281C17.1869 0.559858 17.1142 0.531217 17.0473 0.497665Z" fill="#E9E8D8"/>
<path d="M5.39987 30.9588V36.4585C5.39987 36.9053 5.81949 37.2836 6.38817 37.3541C8.6573 37.6353 12.8205 37.6795 12.8205 37.6795C12.8205 37.6795 16.9836 37.6353 19.2527 37.3541C19.8217 37.2836 20.241 36.9051 20.241 36.4585V30.9588H5.39987Z" fill="#45474A"/>
<path d="M12.8209 4.454C6.91847 4.454 3.55194 7.26974 3.55194 7.26974L4.60801 15.4609C4.60801 15.4609 8.16193 13.9379 12.8209 13.9379C17.48 13.9379 21.034 15.4609 21.034 15.4609L22.09 7.26974C22.09 7.26974 18.7235 4.454 12.8209 4.454Z" fill="#45474A"/>
<path d="M4.02706 29.5951C4.00696 27.6155 3.98244 25.3631 3.9546 23.2658C3.41624 23.0558 2.86603 22.8628 2.31747 22.6682C2.39104 25.1947 2.65581 27.5878 2.9586 29.5954L4.02706 29.5951Z" fill="#45474A"/>
<path d="M3.05112 30.1842C3.53741 33.221 4.08018 35.2363 4.08018 35.2363C4.08018 35.2363 4.06255 33.0489 4.0339 30.1469C3.70658 30.1638 3.37899 30.1759 3.05112 30.1842Z" fill="#45474A"/>
<path d="M3.94421 22.436C3.90481 19.5831 3.86018 17.144 3.81554 16.2803C3.68357 13.7205 2.75948 9.21538 2.75948 9.21538C2.75948 9.21538 2.29742 13.9728 2.29742 21.2973C2.29742 21.3076 2.29742 21.3178 2.29742 21.3281C2.82505 21.7156 3.37609 22.0838 3.94421 22.436Z" fill="#45474A"/>
<path d="M21.6133 29.5951C21.6335 27.6155 21.658 25.3631 21.6858 23.2658C22.2241 23.0558 22.7744 22.8628 23.323 22.6682C23.2494 25.1947 22.9846 27.5878 22.6818 29.5954L21.6133 29.5951Z" fill="#45474A"/>
<path d="M22.5899 30.1842C22.1035 33.221 21.5608 35.2363 21.5608 35.2363C21.5608 35.2363 21.5783 33.0489 21.6073 30.1469C21.9344 30.1638 22.2619 30.1759 22.5899 30.1842Z" fill="#45474A"/>
<path d="M21.6972 22.436C21.7367 19.5831 21.7813 17.144 21.8259 16.2803C21.9578 13.7205 22.8819 9.21538 22.8819 9.21538C22.8819 9.21538 23.344 13.9728 23.344 21.2973C23.344 21.3076 23.344 21.3178 23.344 21.3281C22.8164 21.7156 22.2654 22.0838 21.6972 22.436Z" fill="#45474A"/>
</svg>
`;
    else if (status?.includes("DELIVERED"))
      return `<svg transform="rotate(${bearing})" width="26" height="38" viewBox="0 0 26 38" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.8706 3.38476C22.6858 2.17723 21.5994 1.16564 20.0986 0.813923C18.3976 0.415192 15.889 0 12.8197 0C9.75039 0 7.2418 0.415192 5.54075 0.813923C4.04 1.16564 2.95362 2.17723 2.76875 3.38476C2.39708 5.81328 1.83418 10.4827 1.83418 16.4846C1.83418 23.2912 2.78666 31.6937 3.2443 35.3381C3.38481 36.4569 4.47477 37.3653 5.90499 37.5482C7.57654 37.7621 10.0014 37.9863 12.8195 37.9863C15.6372 37.9863 18.0623 37.7619 19.7339 37.5482C21.1639 37.3653 22.254 36.4567 22.3946 35.3381C22.8522 31.6935 23.8046 23.2912 23.8046 16.4846C23.805 10.4824 23.2421 5.81306 22.8706 3.38476Z" fill="#1F873E"/>
<path d="M22.5458 3.89113C22.3669 2.72269 21.3159 1.74402 19.8636 1.40363C18.2177 1.01792 15.7906 0.615986 12.8208 0.615986C9.8509 0.615986 7.42384 1.01772 5.77795 1.40363C4.32568 1.74402 3.27458 2.72269 3.09577 3.89113C2.7362 6.24079 4.60782 9.65359 4.60782 15.461C4.60782 22.0471 4.95718 27.4327 5.39993 30.959C5.53577 32.0415 4.74695 36.7699 6.13061 36.9468C7.74795 37.1537 10.0942 37.3708 12.8208 37.3708C15.5473 37.3708 17.8936 37.1537 19.5109 36.9468C20.8946 36.7699 20.1055 32.0415 20.2417 30.959C20.6844 27.4326 21.0337 22.0468 21.0337 15.461C21.0337 9.65359 22.9051 6.24079 22.5458 3.89113Z" fill="#22BE46"/>
<path d="M2.29721 12.1838C2.29721 12.1838 0.756219 12.2171 0.0701807 12.9217C-0.110563 13.1074 0.0812064 13.3706 0.37904 13.3433L2.29721 13.1673V12.1838Z" fill="#1F873E"/>
<path d="M8.5941 0.497665C7.40282 0.650242 6.37482 0.849178 5.54165 1.04427C4.92641 1.18851 4.38254 1.44492 3.94005 1.77913C3.9698 1.86376 4.04586 1.94368 4.1522 1.97423C4.38253 2.04069 4.63546 1.95777 4.85754 1.87636C6.03318 1.446 7.20884 1.01564 8.38448 0.585281C8.45448 0.559858 8.52718 0.531217 8.5941 0.497665Z" fill="#E9E8D8"/>
<path d="M23.3436 12.1838C23.3436 12.1838 24.8846 12.2171 25.5709 12.9217C25.7517 13.1074 25.5599 13.3706 25.2621 13.3433L23.3439 13.1673L23.3436 12.1838Z" fill="#1F873E"/>
<path d="M17.0473 0.497665C18.2386 0.650242 19.2665 0.849178 20.0997 1.04427C20.715 1.18851 21.2588 1.44492 21.7014 1.77913C21.6715 1.86376 21.5955 1.94368 21.4892 1.97423C21.2588 2.04069 21.0059 1.95777 20.7838 1.87636C19.6082 1.446 18.4326 1.01564 17.2569 0.585281C17.1869 0.559858 17.1142 0.531217 17.0473 0.497665Z" fill="#E9E8D8"/>
<path d="M5.39989 30.9588V36.4585C5.39989 36.9053 5.8195 37.2836 6.38818 37.3541C8.65731 37.6353 12.8205 37.6795 12.8205 37.6795C12.8205 37.6795 16.9836 37.6353 19.2527 37.3541C19.8217 37.2836 20.241 36.9051 20.241 36.4585V30.9588H5.39989Z" fill="#45474A"/>
<path d="M12.8209 4.454C6.91847 4.454 3.55194 7.26974 3.55194 7.26974L4.60801 15.4609C4.60801 15.4609 8.16193 13.9379 12.8209 13.9379C17.48 13.9379 21.034 15.4609 21.034 15.4609L22.09 7.26974C22.09 7.26974 18.7235 4.454 12.8209 4.454Z" fill="#45474A"/>
<path d="M4.02705 29.5951C4.00695 27.6155 3.98242 25.3631 3.95459 23.2658C3.41623 23.0558 2.86601 22.8628 2.31746 22.6682C2.39102 25.1947 2.65579 27.5878 2.95859 29.5954L4.02705 29.5951Z" fill="#45474A"/>
<path d="M3.05113 30.1842C3.53743 33.221 4.0802 35.2363 4.0802 35.2363C4.0802 35.2363 4.06257 33.0489 4.03391 30.1469C3.70659 30.1638 3.379 30.1759 3.05113 30.1842Z" fill="#45474A"/>
<path d="M3.94421 22.436C3.90481 19.5831 3.86018 17.144 3.81554 16.2803C3.68357 13.7205 2.75948 9.21538 2.75948 9.21538C2.75948 9.21538 2.29742 13.9728 2.29742 21.2973C2.29742 21.3076 2.29742 21.3178 2.29742 21.3281C2.82505 21.7156 3.37609 22.0838 3.94421 22.436Z" fill="#45474A"/>
<path d="M21.6133 29.5951C21.6335 27.6155 21.658 25.3631 21.6858 23.2658C22.2241 23.0558 22.7744 22.8628 23.323 22.6682C23.2494 25.1947 22.9846 27.5878 22.6818 29.5954L21.6133 29.5951Z" fill="#45474A"/>
<path d="M22.5899 30.1842C22.1035 33.221 21.5608 35.2363 21.5608 35.2363C21.5608 35.2363 21.5783 33.0489 21.6073 30.1469C21.9344 30.1638 22.2619 30.1759 22.5899 30.1842Z" fill="#45474A"/>
<path d="M21.6972 22.436C21.7367 19.5831 21.7813 17.144 21.8259 16.2803C21.9578 13.7205 22.8819 9.21538 22.8819 9.21538C22.8819 9.21538 23.344 13.9728 23.344 21.2973C23.344 21.3076 23.344 21.3178 23.344 21.3281C22.8164 21.7156 22.2654 22.0838 21.6972 22.436Z" fill="#45474A"/>
</svg>
`;
    else
      return `<svg transform="rotate(${bearing})" width="26" height="38" viewBox="0 0 26 38" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.8706 3.38476C22.6858 2.17723 21.5993 1.16564 20.0986 0.813923C18.3976 0.415192 15.889 0 12.8197 0C9.75037 0 7.24178 0.415192 5.54073 0.813923C4.03999 1.16564 2.9536 2.17723 2.76873 3.38476C2.39706 5.81328 1.83417 10.4827 1.83417 16.4846C1.83417 23.2912 2.78664 31.6937 3.24428 35.3381C3.3848 36.4569 4.47476 37.3653 5.90498 37.5482C7.57653 37.7621 10.0014 37.9863 12.8195 37.9863C15.6372 37.9863 18.0623 37.7619 19.7338 37.5482C21.1638 37.3653 22.254 36.4567 22.3946 35.3381C22.8522 31.6935 23.8046 23.2912 23.8046 16.4846C23.805 10.4824 23.242 5.81306 22.8706 3.38476Z" fill="#333232"/>
<path d="M22.5458 3.89113C22.3669 2.72269 21.3159 1.74402 19.8636 1.40363C18.2177 1.01792 15.7907 0.615986 12.8208 0.615986C9.85091 0.615986 7.42386 1.01772 5.77796 1.40363C4.32569 1.74402 3.27459 2.72269 3.09578 3.89113C2.73622 6.24079 4.60783 9.65359 4.60783 15.461C4.60783 22.0471 4.95719 27.4327 5.39995 30.959C5.53578 32.0415 4.74696 36.7699 6.13063 36.9468C7.74796 37.1537 10.0942 37.3708 12.8208 37.3708C15.5473 37.3708 17.8936 37.1537 19.5109 36.9468C20.8946 36.7699 20.1055 32.0415 20.2417 30.959C20.6844 27.4326 21.0337 22.0468 21.0337 15.461C21.0337 9.65359 22.9051 6.24079 22.5458 3.89113Z" fill="#413838"/>
<path d="M2.29721 12.1838C2.29721 12.1838 0.756219 12.2171 0.0701807 12.9217C-0.110563 13.1074 0.0812064 13.3706 0.37904 13.3433L2.29721 13.1673V12.1838Z" fill="#333232"/>
<path d="M8.59411 0.497665C7.40283 0.650242 6.37483 0.849178 5.54167 1.04427C4.92642 1.18851 4.38255 1.44492 3.94006 1.77913C3.96982 1.86376 4.04587 1.94368 4.15222 1.97423C4.38255 2.04069 4.63547 1.95777 4.85755 1.87636C6.03319 1.446 7.20886 1.01564 8.3845 0.585281C8.4545 0.559858 8.52719 0.531217 8.59411 0.497665Z" fill="#E9E8D8"/>
<path d="M23.3436 12.1838C23.3436 12.1838 24.8846 12.2171 25.5709 12.9217C25.7517 13.1074 25.5599 13.3706 25.2621 13.3433L23.3439 13.1673L23.3436 12.1838Z" fill="#333232"/>
<path d="M17.0473 0.497665C18.2386 0.650242 19.2665 0.849178 20.0997 1.04427C20.715 1.18851 21.2588 1.44492 21.7014 1.77913C21.6715 1.86376 21.5955 1.94368 21.4892 1.97423C21.2588 2.04069 21.0059 1.95777 20.7838 1.87636C19.6082 1.446 18.4326 1.01564 17.2569 0.585281C17.1869 0.559858 17.1142 0.531217 17.0473 0.497665Z" fill="#E9E8D8"/>
<path d="M5.39987 30.9588V36.4585C5.39987 36.9053 5.81949 37.2836 6.38817 37.3541C8.6573 37.6353 12.8205 37.6795 12.8205 37.6795C12.8205 37.6795 16.9836 37.6353 19.2527 37.3541C19.8217 37.2836 20.241 36.9051 20.241 36.4585V30.9588H5.39987Z" fill="#45474A"/>
<path d="M12.8209 4.454C6.91847 4.454 3.55194 7.26974 3.55194 7.26974L4.60801 15.4609C4.60801 15.4609 8.16193 13.9379 12.8209 13.9379C17.48 13.9379 21.034 15.4609 21.034 15.4609L22.09 7.26974C22.09 7.26974 18.7235 4.454 12.8209 4.454Z" fill="#45474A"/>
<path d="M4.02706 29.5951C4.00696 27.6155 3.98244 25.3631 3.9546 23.2658C3.41624 23.0558 2.86603 22.8628 2.31747 22.6682C2.39104 25.1947 2.65581 27.5878 2.9586 29.5954L4.02706 29.5951Z" fill="#45474A"/>
<path d="M3.05112 30.1842C3.53741 33.221 4.08018 35.2363 4.08018 35.2363C4.08018 35.2363 4.06255 33.0489 4.0339 30.1469C3.70658 30.1638 3.37899 30.1759 3.05112 30.1842Z" fill="#45474A"/>
<path d="M3.94421 22.436C3.90481 19.5831 3.86018 17.144 3.81554 16.2803C3.68357 13.7205 2.75948 9.21538 2.75948 9.21538C2.75948 9.21538 2.29742 13.9728 2.29742 21.2973C2.29742 21.3076 2.29742 21.3178 2.29742 21.3281C2.82505 21.7156 3.37609 22.0838 3.94421 22.436Z" fill="#45474A"/>
<path d="M21.6133 29.5951C21.6335 27.6155 21.658 25.3631 21.6858 23.2658C22.2241 23.0558 22.7744 22.8628 23.323 22.6682C23.2494 25.1947 22.9846 27.5878 22.6818 29.5954L21.6133 29.5951Z" fill="#45474A"/>
<path d="M22.5899 30.1842C22.1035 33.221 21.5608 35.2363 21.5608 35.2363C21.5608 35.2363 21.5783 33.0489 21.6073 30.1469C21.9344 30.1638 22.2619 30.1759 22.5899 30.1842Z" fill="#45474A"/>
<path d="M21.6972 22.436C21.7367 19.5831 21.7813 17.144 21.8259 16.2803C21.9578 13.7205 22.8819 9.21538 22.8819 9.21538C22.8819 9.21538 23.344 13.9728 23.344 21.2973C23.344 21.3076 23.344 21.3178 23.344 21.3281C22.8164 21.7156 22.2654 22.0838 21.6972 22.436Z" fill="#45474A"/>
</svg>
`;
  }
  return `<svg transform="rotate(${bearing})" width="26" height="38" viewBox="0 0 26 38" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.8706 3.38476C22.6858 2.17723 21.5993 1.16564 20.0986 0.813923C18.3976 0.415192 15.889 0 12.8197 0C9.75037 0 7.24178 0.415192 5.54073 0.813923C4.03999 1.16564 2.9536 2.17723 2.76873 3.38476C2.39706 5.81328 1.83417 10.4827 1.83417 16.4846C1.83417 23.2912 2.78664 31.6937 3.24428 35.3381C3.3848 36.4569 4.47476 37.3653 5.90498 37.5482C7.57653 37.7621 10.0014 37.9863 12.8195 37.9863C15.6372 37.9863 18.0623 37.7619 19.7338 37.5482C21.1638 37.3653 22.254 36.4567 22.3946 35.3381C22.8522 31.6935 23.8046 23.2912 23.8046 16.4846C23.805 10.4824 23.242 5.81306 22.8706 3.38476Z" fill="#333232"/>
<path d="M22.5458 3.89113C22.3669 2.72269 21.3159 1.74402 19.8636 1.40363C18.2177 1.01792 15.7907 0.615986 12.8208 0.615986C9.85091 0.615986 7.42386 1.01772 5.77796 1.40363C4.32569 1.74402 3.27459 2.72269 3.09578 3.89113C2.73622 6.24079 4.60783 9.65359 4.60783 15.461C4.60783 22.0471 4.95719 27.4327 5.39995 30.959C5.53578 32.0415 4.74696 36.7699 6.13063 36.9468C7.74796 37.1537 10.0942 37.3708 12.8208 37.3708C15.5473 37.3708 17.8936 37.1537 19.5109 36.9468C20.8946 36.7699 20.1055 32.0415 20.2417 30.959C20.6844 27.4326 21.0337 22.0468 21.0337 15.461C21.0337 9.65359 22.9051 6.24079 22.5458 3.89113Z" fill="#413838"/>
<path d="M2.29721 12.1838C2.29721 12.1838 0.756219 12.2171 0.0701807 12.9217C-0.110563 13.1074 0.0812064 13.3706 0.37904 13.3433L2.29721 13.1673V12.1838Z" fill="#333232"/>
<path d="M8.59411 0.497665C7.40283 0.650242 6.37483 0.849178 5.54167 1.04427C4.92642 1.18851 4.38255 1.44492 3.94006 1.77913C3.96982 1.86376 4.04587 1.94368 4.15222 1.97423C4.38255 2.04069 4.63547 1.95777 4.85755 1.87636C6.03319 1.446 7.20886 1.01564 8.3845 0.585281C8.4545 0.559858 8.52719 0.531217 8.59411 0.497665Z" fill="#E9E8D8"/>
<path d="M23.3436 12.1838C23.3436 12.1838 24.8846 12.2171 25.5709 12.9217C25.7517 13.1074 25.5599 13.3706 25.2621 13.3433L23.3439 13.1673L23.3436 12.1838Z" fill="#333232"/>
<path d="M17.0473 0.497665C18.2386 0.650242 19.2665 0.849178 20.0997 1.04427C20.715 1.18851 21.2588 1.44492 21.7014 1.77913C21.6715 1.86376 21.5955 1.94368 21.4892 1.97423C21.2588 2.04069 21.0059 1.95777 20.7838 1.87636C19.6082 1.446 18.4326 1.01564 17.2569 0.585281C17.1869 0.559858 17.1142 0.531217 17.0473 0.497665Z" fill="#E9E8D8"/>
<path d="M5.39987 30.9588V36.4585C5.39987 36.9053 5.81949 37.2836 6.38817 37.3541C8.6573 37.6353 12.8205 37.6795 12.8205 37.6795C12.8205 37.6795 16.9836 37.6353 19.2527 37.3541C19.8217 37.2836 20.241 36.9051 20.241 36.4585V30.9588H5.39987Z" fill="#45474A"/>
<path d="M12.8209 4.454C6.91847 4.454 3.55194 7.26974 3.55194 7.26974L4.60801 15.4609C4.60801 15.4609 8.16193 13.9379 12.8209 13.9379C17.48 13.9379 21.034 15.4609 21.034 15.4609L22.09 7.26974C22.09 7.26974 18.7235 4.454 12.8209 4.454Z" fill="#45474A"/>
<path d="M4.02706 29.5951C4.00696 27.6155 3.98244 25.3631 3.9546 23.2658C3.41624 23.0558 2.86603 22.8628 2.31747 22.6682C2.39104 25.1947 2.65581 27.5878 2.9586 29.5954L4.02706 29.5951Z" fill="#45474A"/>
<path d="M3.05112 30.1842C3.53741 33.221 4.08018 35.2363 4.08018 35.2363C4.08018 35.2363 4.06255 33.0489 4.0339 30.1469C3.70658 30.1638 3.37899 30.1759 3.05112 30.1842Z" fill="#45474A"/>
<path d="M3.94421 22.436C3.90481 19.5831 3.86018 17.144 3.81554 16.2803C3.68357 13.7205 2.75948 9.21538 2.75948 9.21538C2.75948 9.21538 2.29742 13.9728 2.29742 21.2973C2.29742 21.3076 2.29742 21.3178 2.29742 21.3281C2.82505 21.7156 3.37609 22.0838 3.94421 22.436Z" fill="#45474A"/>
<path d="M21.6133 29.5951C21.6335 27.6155 21.658 25.3631 21.6858 23.2658C22.2241 23.0558 22.7744 22.8628 23.323 22.6682C23.2494 25.1947 22.9846 27.5878 22.6818 29.5954L21.6133 29.5951Z" fill="#45474A"/>
<path d="M22.5899 30.1842C22.1035 33.221 21.5608 35.2363 21.5608 35.2363C21.5608 35.2363 21.5783 33.0489 21.6073 30.1469C21.9344 30.1638 22.2619 30.1759 22.5899 30.1842Z" fill="#45474A"/>
<path d="M21.6972 22.436C21.7367 19.5831 21.7813 17.144 21.8259 16.2803C21.9578 13.7205 22.8819 9.21538 22.8819 9.21538C22.8819 9.21538 23.344 13.9728 23.344 21.2973C23.344 21.3076 23.344 21.3178 23.344 21.3281C22.8164 21.7156 22.2654 22.0838 21.6972 22.436Z" fill="#45474A"/>
</svg>
`;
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

export class CustomMarkerMapbox {
  constructor(position, items, map, onClickCallback = null, mapboxgl = null) {
    this.position = position;
    this.items = items || [];
    this.map = map;
    this.mapboxgl = mapboxgl; // Store the mapboxgl instance
    this.div = null;
    this.totalspan = null;
    this.childSpans = []; // Track child spans for cleanup
    this.onClickCallback = onClickCallback; // Store the click callback
    this.marker = null;
    this.isAdded = false;

    this.createMarker();
  }

  createMarker() {
    // Create the main container div
    this.div = document.createElement("div");
    this.div.className = "circular-label-cluster";

    // Set high z-index to ensure marker is visible
    this.div.style.zIndex = "999";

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

    // Add click event listener to the center circle
    if (this.onClickCallback) {
      this.totalspan.addEventListener("click", (e) => {
        e.stopPropagation();
        this.onClickCallback(this.items, null); // null indicates center circle click (no specific item)
      });
    }

    this.totalspan.appendChild(p);
    this.div.appendChild(this.totalspan);
    // Only create child spans if there are multiple items
    if (this.items.length > 1) {
      this.createChildSpans();
    }

    if (this.mapboxgl) {
      this.marker = new this.mapboxgl.Marker({
        element: this.div,
      }).setLngLat([this.position.lng, this.position.lat]);
    } else if (window.mapboxgl) {
      this.marker = new window.mapboxgl.Marker({
        element: this.div,
      }).setLngLat([this.position.lng, this.position.lat]);
    } else {
      // Fallback: create a simple positioned div
      this.div.style.position = "absolute";
      this.div.style.left = "0";
      this.div.style.top = "0";
      this.div.style.pointerEvents = "auto";
      this.marker = {
        addTo: (map) => {
          if (map && map.getContainer) {
            const container = map.getContainer();
            if (container) {
              container.appendChild(this.div);
              this.isAdded = true;
            }
          }
        },
        remove: () => {
          if (this.div && this.div.parentNode) {
            this.div.parentNode.removeChild(this.div);
            this.isAdded = false;
          }
        },
        setLngLat: (lngLat) => {
          // Convert lngLat to pixel coordinates and position the div
          if (this.map && this.map.project) {
            const point = this.map.project(lngLat);
            this.div.style.left = point.x + "px";
            this.div.style.top = point.y + "px";
          }
          return this;
        },
        getLngLat: () => {
          return [this.position.lng, this.position.lat];
        },
      };
    }
  }

  createChildSpans() {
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

  // Add marker to map
  addTo(map) {
    if (this.marker && !this.isAdded) {
      if (typeof this.marker.addTo === "function") {
        this.marker.addTo(map);
        this.isAdded = true;
      } else {
        console.error("Marker does not have addTo method:", this.marker);
      }
    }
  }

  // Remove marker from map
  remove() {
    if (this.marker && this.isAdded) {
      this.marker.remove();
      this.isAdded = false;
    }
    this.cleanup();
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
      this.createChildSpans();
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

  // Cleanup method
  cleanup() {
    // Clean up child spans
    this.childSpans.forEach((span) => {
      if (span && span.parentNode) {
        try {
          span.parentNode.removeChild(span);
        } catch (e) {
          console.warn("CustomMarkerMapbox: Error removing child span:", e);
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
        console.warn("CustomMarkerMapbox: Error removing main div:", e);
        // Final fallback: try to hide it
        try {
          this.div.style.display = "none";
          this.div.style.visibility = "hidden";
          this.div.style.opacity = "0";
        } catch (e2) {
          console.error("CustomMarkerMapbox: Failed to hide main div:", e2);
        }
      }
    }

    this.div = null;
    this.totalspan = null;
    this.marker = null;
  }

  // Emergency cleanup method to force remove DOM elements
  forceCleanup() {
    // Force remove from map
    try {
      if (this.marker) {
        this.marker.remove();
      }
    } catch (e) {
      console.warn("CustomMarkerMapbox: Error in force cleanup remove:", e);
    }

    // Force hide all elements
    if (this.div) {
      try {
        this.div.style.display = "none";
        this.div.style.visibility = "hidden";
        this.div.style.opacity = "0";
        this.div.style.pointerEvents = "none";
      } catch (e) {
        console.warn("CustomMarkerMapbox: Error hiding main div:", e);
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
          console.warn("CustomMarkerMapbox: Error hiding child span:", e);
        }
      }
    });
  }

  // Get the Mapbox marker instance
  getMarker() {
    return this.marker;
  }

  // Get the position
  getLngLat() {
    return this.marker ? this.marker.getLngLat() : null;
  }

  // Set new position
  setLngLat(lngLat) {
    if (this.marker) {
      this.marker.setLngLat(lngLat);
    }
  }
}
