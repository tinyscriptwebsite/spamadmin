<template>
  <div class="p-4">
    <h3>Date Filter Test</h3>
    
    <div class="mb-4">
      <h4>DatePickerMap Output</h4>
      <DatePickerMap :defaultItem="0" @update="onDateUpdate" />
      
      <div class="mt-3">
        <h5>Selected Date Range:</h5>
        <p><strong>Start:</strong> {{ selectedDate.start }}</p>
        <p><strong>End:</strong> {{ selectedDate.end }}</p>
        <p><strong>Type:</strong> {{ typeof selectedDate.start }}</p>
      </div>
    </div>

    <div class="mb-4">
      <h4>API Request URL</h4>
      <div class="bg-light p-3 rounded">
        <code>{{ apiUrl }}</code>
      </div>
    </div>

    <div class="mb-4">
      <h4>Expected Behavior</h4>
      <div class="alert alert-success">
        <p>✅ <strong>Before:</strong> Date objects with timezone info</p>
        <p>✅ <strong>After:</strong> UTC ISO strings (e.g., "2025-08-07T00:00:00.000Z")</p>
        <p>✅ <strong>Result:</strong> Proper timezone filtering for India (UTC+5:30)</p>
      </div>
    </div>
  </div>
</template>

<script>
import DatePickerMap from '~/components/DatePickerMap.vue';

export default {
  name: 'DateFilterTest',
  components: {
    DatePickerMap
  },
  data() {
    return {
      selectedDate: {
        start: null,
        end: null
      }
    };
  },
  computed: {
    apiUrl() {
      if (!this.selectedDate.start || !this.selectedDate.end) {
        return "No date selected";
      }
      return `/api/v1/order?createdAt[gte]=${this.selectedDate.start}&createdAt[lte]=${this.selectedDate.end}`;
    }
  },
  methods: {
    onDateUpdate(dateRange) {
      this.selectedDate = dateRange;
      console.log('DatePickerMap output:', dateRange);
    }
  }
};
</script> 