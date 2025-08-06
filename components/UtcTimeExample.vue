<template>
  <div class="p-4">
    <h3>UTC to Local Time Conversion Example</h3>
    
    <div class="mb-4">
      <h4>Original UTC Data:</h4>
      <pre>{{ JSON.stringify(originalData, null, 2) }}</pre>
    </div>

    <div class="mb-4">
      <h4>Converted to Local Time:</h4>
      <div class="row">
        <div class="col-md-6">
          <p><strong>Created At (Local):</strong> {{ formatUtcToLocal(originalData.createdAt, 'MM/DD/YYYY, hh:mm:ss A') }}</p>
          <p><strong>Expected Delivery Time (Local):</strong> {{ formatUtcToLocal(originalData.expectedDeliveryTime, 'MM/DD/YYYY, hh:mm:ss A') }}</p>
          <p><strong>Reschedule Time (Local):</strong> {{ formatUtcToLocal(originalData.rescheduleTime, 'MM/DD/YYYY, hh:mm:ss A') }}</p>
          <p><strong>Updated At (Local):</strong> {{ formatUtcToLocal(originalData.updatedAt, 'MM/DD/YYYY, hh:mm:ss A') }}</p>
        </div>
        <div class="col-md-6">
          <p><strong>Date for Reschedule:</strong> {{ utcToLocalDateString(originalData.rescheduleTime) }}</p>
          <p><strong>Time for Reschedule:</strong> {{ utcToLocalTimeString(originalData.rescheduleTime) }}</p>
        </div>
      </div>
    </div>

    <div class="mb-4">
      <h4>Reschedule Form Example:</h4>
      <div class="row">
        <div class="col-md-4">
          <label>Date:</label>
          <input type="date" v-model="rescheduleDate" class="form-control" />
        </div>
        <div class="col-md-4">
          <label>Time:</label>
          <input type="time" v-model="rescheduleTime" class="form-control" />
        </div>
        <div class="col-md-4">
          <label>UTC ISO String:</label>
          <input type="text" :value="localToUtcISOString(rescheduleDate, rescheduleTime)" class="form-control" readonly />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { 
  utcToLocalDateString, 
  utcToLocalTimeString, 
  localToUtcISOString, 
  formatUtcToLocal 
} from '~/utils/utils.js';

export default {
  name: 'UtcTimeExample',
  data() {
    return {
      originalData: {
        "_id": {
          "$oid": "68939933ac70d01aa49862cf"
        },
        "delay": false,
        "hasComplaint": false,
        "address": "Bajrang Aashram Rd, Hirawadi, Bapunagar, Ahmedabad, Gujarat 380038, India",
        "city": "Ahmedabad",
        "cancelReason": "-",
        "rescheduleReason": "System reschedule",
        "ETADelay": 0,
        "remainingMinutes": 2,
        "updatedTotalMinutes": 0,
        "taskTimeInSeconds": 0,
        "receivedAmount": 0,
        "unpaidCollection": 0,
        "paidCollection": 0,
        "rollOver": false,
        "rollOverDays": [],
        "orderAmount": 100,
        "orderQuantity": 0.9,
        "ETA": "06:07:23 p. m.",
        "ETADuration": "3 mins",
        "ETAValue": 2,
        "isScheduled": false,
        "order": 2,
        "tryToFindDriver": 0,
        "area": "380038",
        "destination": "380038",
        "destinationLocation": {
          "type": "Point",
          "coordinates": [
            72.63998,
            23.0484156
          ]
        },
        "isCollection": false,
        "status": "RESCHEDULE_REQUEST",
        "creator": {
          "$oid": "6867aeab7944ada7b58729a4"
        },
        "driver": {
          "$oid": "686dfef78e9ddb19228e11c9"
        },
        "client": {
          "$oid": "68939933ac70d01aa49862be"
        },
        "orderSequence": 12,
        "product": [
          {
            "$oid": "687dc58e5fbfba3df8f1333a"
          }
        ],
        "package": [
          {
            "$oid": "68939933ac70d01aa49862ca"
          }
        ],
        "deleted": false,
        "statusUpdateHistory": [],
        "driverPointHistory": [],
        "timeline": [],
        "createdAt": {
          "$date": "2025-08-06T18:04:35.914Z"
        },
        "updatedAt": {
          "$date": "2025-08-06T20:30:15.459Z"
        },
        "orderId": 48,
        "__v": 0,
        "expectedDeliveryTime": {
          "$date": "2025-08-06T18:07:23.955Z"
        },
        "deliveryDate": {
          "$date": "2025-08-06T00:00:00.000Z"
        },
        "rescheduleTime": {
          "$date": "2025-08-06T00:00:00.000Z"
        }
      },
      rescheduleDate: '',
      rescheduleTime: ''
    };
  },
  mounted() {
    // Initialize reschedule form with current reschedule time
    this.rescheduleDate = utcToLocalDateString(this.originalData.rescheduleTime);
    this.rescheduleTime = utcToLocalTimeString(this.originalData.rescheduleTime);
  },
  methods: {
    utcToLocalDateString,
    utcToLocalTimeString,
    localToUtcISOString,
    formatUtcToLocal
  }
};
</script> 