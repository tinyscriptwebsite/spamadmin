<template>
  <div>
    <div
        id="headdtpicker"
        class="head-dtp-dropdown bg-white form-select h-100"
      >
        <i class="fa fa-calendar-alt"></i>&nbsp;
        <span></span>
      </div>
    <!-- <input type="text" id="headdtpicker" class="head-dtp-dropdown bg-white form-select h-100" /> -->
  </div>
</template>

<script>
import moment from 'moment';
import jQuery from 'jquery';

export default {
  mounted() {
    this.initDatePicker();
  },
  methods: {
    initDatePicker() {
      // Ensure jQuery is available
      const $ = jQuery;
      
      if (typeof $.fn.daterangepicker !== 'function') {
        console.error('daterangepicker is not loaded!');
        return;
      }

      $('#headdtpicker').daterangepicker({
        showDropdowns: true,
        singleDatePicker: false,
        linkedCalendars: true,
        autoUpdateInput: true,
        startDate: moment().startOf('month'),
        endDate: moment().endOf('month'),
        ranges: {
          'Today': [moment(), moment()],
          'Yesterday': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
          'Last 7 Days': [moment().subtract(6, 'days'), moment()],
          'Last 30 Days': [moment().subtract(29, 'days'), moment()],
          'This Month': [moment().startOf('month'), moment().endOf('month')],
          'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')]
        }
      }, this.headdtpickerCallBack);

      $('#headdtpicker').on('apply.daterangepicker', function(ev, picker) {
            headdtpickerCallBack(picker.startDate, picker.endDate);
        });
        $('#headdtpicker').on('cancel.daterangepicker', function(ev, picker) {
            $(this).val('');
            $('#headdtpicker span').html('');
        });
        // Set the initial state to current month range
        $('#headdtpicker span').html(moment().startOf('month').format('MMM D, YYYY') + ' - ' + moment().endOf('month').format('MMM D, YYYY'));
    },
    headdtpickerCallBack(start, end) {
      if (start && end) {
        $('#headdtpicker span').html(start.format('MMM D, YYYY') + ' - ' + end.format('MMM D, YYYY'));
       // document.getElementById('headdtpicker').value = start.format('MMM D, YYYY') + ' - ' + end.format('MMM D, YYYY');
      } else {
        $('#headdtpicker span').html('');
      }
    }
  }
};
</script>