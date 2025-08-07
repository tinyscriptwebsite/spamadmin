# UTC to Local Time Conversion for Reschedule Orders

## Problem
The backend stores all timestamps in UTC format, but when displaying or working with reschedule orders in the frontend, we need to convert these UTC times to the user's local timezone.

### Additional Timezone Issue
When filtering orders by date range (e.g., "Today"), there's a timezone mismatch:
- **User selects**: Today (7 Aug 00:00 to 7 Aug 23:59) in local timezone
- **Backend stores**: UTC timestamps (e.g., 18:30 UTC)
- **Problem**: UTC 18:30 becomes 8 Aug 00:00 in India (UTC+5:30), so it doesn't match "Today" filter

## Solution
We've created utility functions in `utils/utils.js` to handle UTC to local time conversion and proper date filtering:

### Utility Functions

#### 1. `utcToLocalDateString(utcDate)`
Converts a UTC date to a local date string in YYYY-MM-DD format for date inputs.

```javascript
import { utcToLocalDateString } from '~/utils/utils.js';

// Example usage
const utcDate = "2025-08-06T00:00:00.000Z";
const localDate = utcToLocalDateString(utcDate);
// Returns: "2025-08-06" (in local timezone)
```

#### 2. `utcToLocalTimeString(utcDate)`
Converts a UTC date to a local time string in HH:MM format for time inputs.

```javascript
import { utcToLocalTimeString } from '~/utils/utils.js';

// Example usage
const utcDate = "2025-08-06T18:30:00.000Z";
const localTime = utcToLocalTimeString(utcDate);
// Returns: "18:30" (in local timezone)
```

#### 3. `localToUtcISOString(dateString, timeString)`
Converts local date and time strings back to UTC ISO string for sending to backend.

```javascript
import { localToUtcISOString } from '~/utils/utils.js';

// Example usage
const dateString = "2025-08-06";
const timeString = "18:30";
const utcISO = localToUtcISOString(dateString, timeString);
// Returns: "2025-08-06T18:30:00.000Z" (UTC)
```

#### 4. `formatUtcToLocal(utcDate, format)`
Formats a UTC date for display in local timezone with custom format.

```javascript
import { formatUtcToLocal } from '~/utils/utils.js';

// Example usage
const utcDate = "2025-08-06T18:30:00.000Z";
const localFormatted = formatUtcToLocal(utcDate, 'MM/DD/YYYY, hh:mm:ss A');
// Returns: "08/06/2025, 06:30:00 PM" (in local timezone)
```

#### 5. `localDateRangeToUtc(startDate, endDate)`
Converts local date range to UTC for backend filtering.

```javascript
import { localDateRangeToUtc } from '~/utils/utils.js';

// Example usage
const localStart = new Date('2025-08-07T00:00:00');
const localEnd = new Date('2025-08-07T23:59:59');
const utcRange = localDateRangeToUtc(localStart, localEnd);
// Returns: { start: "2025-08-06T18:30:00.000Z", end: "2025-08-07T18:29:59.999Z" }
```

#### 6. `isUtcDateInLocalRange(utcDate, localStartDate, localEndDate)`
Checks if a UTC date falls within a local date range.

```javascript
import { isUtcDateInLocalRange } from '~/utils/utils.js';

// Example usage
const utcDate = "2025-08-07T18:30:00.000Z";
const localStart = "2025-08-07";
const localEnd = "2025-08-07";
const isInRange = isUtcDateInLocalRange(utcDate, localStart, localEnd);
// Returns: true (for India timezone)
```

## Implementation in Components

### RescheduleOrder Component
The `RescheduleOrder.vue` component has been updated to use these utility functions:

```javascript
import { utcToLocalDateString, utcToLocalTimeString, localToUtcISOString } from '~/utils/utils.js';

// When opening the reschedule dialog
open() {
  this.dialog = true;
  const rescheduleTime = this.orderData?.rescheduleTime;
  if (rescheduleTime) {
    // Convert UTC rescheduleTime to local date and time
    this.date = utcToLocalDateString(rescheduleTime);
    this.time = utcToLocalTimeString(rescheduleTime);
  }
},

// When submitting the reschedule
submit() {
  // Convert local date and time to UTC ISO string
  const deliveryDate = localToUtcISOString(this.date, this.time);
  this.body = { createdAt: deliveryDate };
  // ... rest of submit logic
}
```

### All Deliveries Page
The `all-deliveries.vue` page has been updated to use UTC date range conversion:

```javascript
import { localDateRangeToUtc } from '~/utils/utils.js';

// In getData method
async getData() {
  // Convert local date range to UTC for backend filtering
  let dateFilter = "";
  if (this.date && this.date.start && this.date.end) {
    const utcRange = localDateRangeToUtc(this.date.start, this.date.end);
    dateFilter = `&createdAt[gte]=${utcRange.start}&createdAt[lte]=${utcRange.end}`;
  }
  
  let url = `/api/v1/order?page=1&limit=${this.limit}&deleted=false${this.orderStatusQuery}${dateFilter}`;
  // ... rest of API call
}
```

### Order Details Page
The order details page has been updated to handle null/undefined time values properly:

```javascript
formatTime(time, format) {
  if (!time) return "-";
  if (format) {
    return moment(time).format(format);
  }
  return moment(time).format("hh:mm:ss A");
}
```

## Example Data Flow

### Backend Data (UTC)
```json
{
  "rescheduleTime": {
    "$date": "2025-08-06T00:00:00.000Z"
  },
  "expectedDeliveryTime": {
    "$date": "2025-08-06T18:07:23.955Z"
  },
  "createdAt": {
    "$date": "2025-08-06T18:04:35.914Z"
  }
}
```

### Frontend Display (Local Timezone)
- **Reschedule Time**: 08/06/2025, 12:00:00 AM (local)
- **Expected Delivery**: 08/06/2025, 06:07:23 PM (local)
- **Created At**: 08/06/2025, 06:04:35 PM (local)

### Form Inputs
- **Date Input**: "2025-08-06"
- **Time Input**: "18:30"
- **UTC ISO String**: "2025-08-06T18:30:00.000Z"

### Date Filtering (India Example)
- **User selects**: Today (7 Aug 00:00 to 7 Aug 23:59)
- **Local range**: 7 Aug 00:00 to 7 Aug 23:59
- **UTC range sent to backend**: 6 Aug 18:30 to 7 Aug 18:29
- **Order with UTC 18:30**: ✅ Now matches the filter!

## Key Points

1. **Backend Always UTC**: All timestamps sent to/from the backend are in UTC format
2. **Frontend Display Local**: All displayed times are converted to user's local timezone
3. **Form Inputs Local**: Date and time inputs use local timezone values
4. **Submission UTC**: When submitting forms, local values are converted back to UTC
5. **Date Filtering UTC**: Local date ranges are converted to UTC before backend filtering

## Testing

You can test the UTC to local conversion using:
- `UtcTimeExample.vue` - Demonstrates basic UTC to local conversion
- `TimezoneFilterExample.vue` - Demonstrates timezone filtering solution

## Browser Compatibility

These functions use the native JavaScript `Date` object and Moment.js, which are well-supported across all modern browsers. The conversion automatically handles:
- Daylight Saving Time (DST)
- Different timezone offsets
- Date formatting for different locales

## Timezone Filtering Solution

### Problem
When filtering orders by date range, there's a timezone mismatch:
- User in India selects "Today" (7 Aug 00:00 to 7 Aug 23:59)
- Order has UTC time 18:30 (7 Aug)
- In India timezone, UTC 18:30 becomes 8 Aug 00:00
- Order doesn't appear in "Today" filter

### Solution
Convert local date range to UTC before sending to backend:
- Local "Today": 7 Aug 00:00 to 7 Aug 23:59
- UTC "Today": 6 Aug 18:30 to 7 Aug 18:29
- Now UTC time 18:30 (7 Aug) matches the filter!

### API Request Example
**Before (Wrong):**
```
/api/v1/order?createdAt[gte]=2025-08-07T00:00:00.000Z&createdAt[lte]=2025-08-07T23:59:59.999Z
```

**After (Correct):**
```
/api/v1/order?createdAt[gte]=2025-08-06T18:30:00.000Z&createdAt[lte]=2025-08-07T18:29:59.999Z
``` 