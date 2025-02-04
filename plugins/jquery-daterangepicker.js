import jQuery from 'jquery';
import moment from 'moment'; // Import moment.js
import 'daterangepicker/daterangepicker.css'; // Import CSS for daterangepicker

if (process.client) {
  window.$ = window.jQuery = jQuery;
  window.moment = moment; // Make moment globally available
  require('daterangepicker'); // Import the daterangepicker JS
}
