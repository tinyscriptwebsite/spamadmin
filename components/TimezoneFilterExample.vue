<template>
  <div class="p-4">
    <h3>Timezone Filter Example</h3>
    
    <div class="mb-4">
      <h4>Your Location: India (UTC+5:30)</h4>
      <p>Current local time: {{ new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) }}</p>
      <p>Current UTC time: {{ new Date().toISOString() }}</p>
    </div>

    <div class="mb-4">
      <h4>Date Range Selection</h4>
      <div class="row">
        <div class="col-md-6">
          <label>Local Date Range:</label>
          <div class="form-group">
            <input type="date" v-model="localStartDate" class="form-control" />
            <input type="date" v-model="localEndDate" class="form-control mt-2" />
          </div>
        </div>
        <div class="col-md-6">
          <label>UTC Date Range (for backend):</label>
          <div class="form-group">
            <input type="text" :value="utcRange.start" class="form-control" readonly />
            <input type="text" :value="utcRange.end" class="form-control mt-2" readonly />
          </div>
        </div>
      </div>
    </div>

    <div class="mb-4">
      <h4>Example Order Data</h4>
      <div class="row">
        <div class="col-md-6">
          <h5>Order with UTC time 18:30</h5>
          <p><strong>UTC Time:</strong> 2025-08-07T18:30:00.000Z</p>
          <p><strong>Local Time (India):</strong> {{ formatUtcToLocal('2025-08-07T18:30:00.000Z', 'MM/DD/YYYY, hh:mm:ss A') }}</p>
          <p><strong>Is in today's range?</strong> {{ isInTodayRange('2025-08-07T18:30:00.000Z') ? '✅ YES' : '❌ NO' }}</p>
        </div>
        <div class="col-md-6">
          <h5>Order with UTC time 00:00</h5>
          <p><strong>UTC Time:</strong> 2025-08-08T00:00:00.000Z</p>
          <p><strong>Local Time (India):</strong> {{ formatUtcToLocal('2025-08-08T00:00:00.000Z', 'MM/DD/YYYY, hh:mm:ss A') }}</p>
          <p><strong>Is in today's range?</strong> {{ isInTodayRange('2025-08-08T00:00:00.000Z') ? '✅ YES' : '❌ NO' }}</p>
        </div>
      </div>
    </div>

    <div class="mb-4">
      <h4>Problem & Solution</h4>
      <div class="alert alert-info">
        <h5>Problem:</h5>
        <p>When you select "Today" (7 Aug 00:00 to 7 Aug 23:59), but an order has UTC time 18:30, it becomes 8 Aug 00:00 in your local timezone (India UTC+5:30). So the order doesn't appear in today's filter.</p>
        
        <h5>Solution:</h5>
        <p>Convert the local date range to UTC before sending to backend:</p>
        <ul>
          <li>Local "Today": 7 Aug 00:00 to 7 Aug 23:59</li>
          <li>UTC "Today": 6 Aug 18:30 to 7 Aug 18:29</li>
          <li>Now UTC time 18:30 (7 Aug) matches the filter!</li>
        </ul>
      </div>
    </div>

    <div class="mb-4">
      <h4>API Request Example</h4>
      <div class="bg-light p-3 rounded">
        <p><strong>Before (Wrong):</strong></p>
        <code>/api/v1/order?createdAt[gte]=2025-08-07T00:00:00.000Z&createdAt[lte]=2025-08-07T23:59:59.999Z</code>
        
        <p class="mt-3"><strong>After (Correct):</strong></p>
        <code>/api/v1/order?createdAt[gte]=2025-08-06T18:30:00.000Z&createdAt[lte]=2025-08-07T18:29:59.999Z</code>
      </div>
    </div>
  </div>
</template>

<script>
import { 
  localDateRangeToUtc, 
  getUtcDateRangeForLocalDate, 
  isUtcDateInLocalRange,
  formatUtcToLocal 
} from '~/utils/utils.js';

export default {
  name: 'TimezoneFilterExample',
  data() {
    return {
      localStartDate: new Date().toISOString().split('T')[0], // Today
      localEndDate: new Date().toISOString().split('T')[0],   // Today
    };
  },
  computed: {
    utcRange() {
      return localDateRangeToUtc(this.localStartDate, this.localEndDate);
    }
  },
  methods: {
    formatUtcToLocal,
    isInTodayRange(utcDate) {
      const today = new Date().toISOString().split('T')[0];
      return isUtcDateInLocalRange(utcDate, today, today);
    }
  }
};
</script> 