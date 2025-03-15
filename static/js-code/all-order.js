var orderTable = new DataTable("#ad-to-table", {
  responsive: true,
  lengthChange: false,
  info: true,
  pageLength: 10,
  language: {
    info: "Showing _START_-_END_ from _TOTAL_",
  },
  columnDefs: [
    { targets: -1, orderable: false },
    { width: "17%", targets: 1 },
  ],
  order: [], // Disable initial sorting
});
$("#to-search").on("keyup", function () {
  var searchValue = $(this).val();
  orderTable.search(searchValue).draw();
});
// $(document).on("click", ".co-slider-opener", function (event) {
//   event.stopPropagation();
//   $(".crm-right-area").addClass("overflow-hidden");
//   $(".co-slider").addClass("active");
//   $("body").append("<div class='backdrop'></div>");
// });
// $(document).on("click", ".co-closer", function () {
//   $(".crm-right-area").removeClass("overflow-hidden");
//   $(".co-slider").removeClass("active");
//   $(".backdrop").fadeOut();
// });
// $(document).on("click", ".ao-analytics-opener", function (event) {
//   event.stopPropagation();
//   var aochartsID = $(this).attr("data-id");
//   $(".crm-right-area").addClass("overflow-hidden");
//   $(aochartsID).addClass("active");
//   $("body").append("<div class='backdrop'></div>");
// });
// $(document).on("click", ".charts-closer", function () {
//   $(".crm-right-area").removeClass("overflow-hidden");
//   $(".charts-slider-1").removeClass("active");
//   $(".backdrop").fadeOut();
//   setTimeout(() => {
//     $(".backdrop").remove();
//   }, 350);
// });
// $(document).on("click", function (event) {
//   if (
//     !$(event.target).closest(".charts-slider-1,.co-slider,.select2-dropdown")
//       .length
//   ) {
//     $(".charts-closer,.co-closer").trigger("click");
//   }
// });
// $(document).on("click", ".d-stat-pills .nav-link", function () {
//   var navlinkText = $(this).text();
//   $(this)
//     .parents(".charts-slider-1")
//     .find("#charts-title-1-period")
//     .text(navlinkText);
// });
// $(document).ready(function () {
//   $("#countryCode, #countries, #province1").select2({
//     dropdownCssClass: "oi-select2-dropdown",
//   });
// });
// $("#ordersactivityfilter").select2({
//   dropdownCssClass: "oi-select2-dropdown",
// });
// $("#headdtpicker").daterangepicker(
//   {
//     showDropdowns: true,
//     singleDatePicker: false,
//     linkedCalendars: true,
//     autoUpdateInput: true,
//     startDate: moment().startOf("month"), // Set the start date to the beginning of the current month
//     endDate: moment().endOf("month"),
//     ranges: {
//       Today: [moment(), moment()],
//       Yesterday: [moment().subtract(1, "days"), moment().subtract(1, "days")],
//       "Last 7 Days": [moment().subtract(6, "days"), moment()],
//       "Last 30 Days": [moment().subtract(29, "days"), moment()],
//       "This Month": [moment().startOf("month"), moment().endOf("month")],
//       "Last Month": [
//         moment().subtract(1, "month").startOf("month"),
//         moment().subtract(1, "month").endOf("month"),
//       ],
//     },
//   },
//   headdtpickerCallBack
// );
// function headdtpickerCallBack(start, end) {
//   if (start && end) {
//     $("#headdtpicker span").html(
//       start.format("MMM D, YYYY") + " - " + end.format("MMM D, YYYY")
//     );
//   } else {
//     $("#headdtpicker span").html("");
//   }
// }
// $("#headdtpicker").on("apply.daterangepicker", function (ev, picker) {
//   headdtpickerCallBack(picker.startDate, picker.endDate);
// });
// $("#headdtpicker").on("cancel.daterangepicker", function (ev, picker) {
//   $(this).val("");
//   $("#headdtpicker span").html("");
// });
// // Set the initial state to current month range
// $("#headdtpicker span").html(
//   moment().startOf("month").format("MMM D, YYYY") +
//     " - " +
//     moment().endOf("month").format("MMM D, YYYY")
// );

// //dcharttoday
// var dcharttodayoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["Today", "Yesterday"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["Today", "Yesterday"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var dcharttoday = new ApexCharts(
//   document.querySelector("#dcharttoday"),
//   dcharttodayoptions
// );
// dcharttoday.render();
// //dcharttm
// var dcharttmoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["This Month", "Last Month"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["This Month", "Last Month"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var dcharttm = new ApexCharts(
//   document.querySelector("#dcharttm"),
//   dcharttmoptions
// );
// dcharttm.render();
// //dchartlm
// var dchartlmoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["Last Month", "November 2024"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["Last Month", "November 2024"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var dchartlm = new ApexCharts(
//   document.querySelector("#dchartlm"),
//   dchartlmoptions
// );
// dchartlm.render();

// //oade
// // Data for the chart
// const prodData = [
//   {
//     name: "Product Name 1",
//     DateTime: "15 Jan 2025 at 10:23pm",
//     quantity: "20kg",
//     value: 35,
//   },
//   {
//     name: "Product Name 2",
//     DateTime: "15 Jan 2025 at 10:23pm",
//     quantity: "302gm",
//     value: 20,
//   },
//   {
//     name: "Product Name 3",
//     DateTime: "15 Jan 2025 at 10:23pm",
//     quantity: "13kg",
//     value: 25,
//   },
//   {
//     name: "Product Name 4",
//     DateTime: "15 Jan 2025 at 10:23pm",
//     quantity: "253kg",
//     value: 15,
//   },
//   {
//     name: "Product Name 5",
//     DateTime: "15 Jan 2025 at 10:23pm",
//     quantity: "640gm",
//     value: 5,
//   },
// ];

// // Prepare data for chart series and labels
// const series = prodData.map((prod) => prod.value);
// const labels = prodData.map(
//   (prod) => `${prod.name} (${prod.DateTime}, ${prod.quantity})`
// );
// var oadeoptions = {
//   chart: {
//     type: "donut",
//     height: 350,
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: series,
//   labels: labels,
//   colors: ["#697FF4", "#4FB2F9", "#7EEC94", "#F9C06C", "#FD7C34"],
//   plotOptions: {
//     pie: {
//       donut: {
//         size: "65%",
//         labels: {
//           show: false, // Hides the total/cancellation title in the center
//         },
//       },
//     },
//   },
//   dataLabels: {
//     enabled: false,
//   },
//   tooltip: {
//     custom: function ({ series, seriesIndex, w }) {
//       const prod = prodData[seriesIndex];
//       return `
//                   <div style="
//                       padding: 8px;
//                       font-size: 15px;
//                       line-height: 1.5; color:#969696;
//                       background: #F0F1F3; font-weight:600;
//                       border-radius: 4px;
//                       box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
//                   ">
//                       ${prod.name}<br>
//                       ${prod.DateTime}<br>
//                       ${prod.quantity}
//                   </div>
//               `;
//     },
//   },
//   legend: {
//     show: false,
//   },
// };
// var oade = new ApexCharts(document.querySelector("#oade"), oadeoptions);
// oade.render();
// // Generate the custom legend as a table
// // const legendTable = document.getElementById("legendTable");
// // prodData.forEach((prod) => {
// //   const row = document.createElement("tr");
// //   row.innerHTML = `
// //           <td>${prod.name}</td>
// //           <td>${prod.DateTime}</td>
// //           <td>${prod.quantity}</td>
// //       `;
// //   legendTable.appendChild(row);
// // });

// //oapdcharttoday
// var oapdcharttodayoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["Today", "Yesterday"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["Today", "Yesterday"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var oapdcharttoday = new ApexCharts(
//   document.querySelector("#oapdcharttoday"),
//   oapdcharttodayoptions
// );
// oapdcharttoday.render();
// //oapdcharttm
// var oapdcharttmoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["This Month", "Last Month"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["This Month", "Last Month"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var oapdcharttm = new ApexCharts(
//   document.querySelector("#oapdcharttm"),
//   oapdcharttmoptions
// );
// oapdcharttm.render();
// //oapdchartlm
// var oapdchartlmoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["Last Month", "November 2024"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["Last Month", "November 2024"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var oapdchartlm = new ApexCharts(
//   document.querySelector("#oapdchartlm"),
//   oapdchartlmoptions
// );
// oapdchartlm.render();

// //oapde
// // Data for the chart
// const oapdeprodData = [
//   {
//     name: "Product Name 1",
//     DateTime: "12 Jan 2025 at 10:23pm",
//     quantity: "120kg",
//     value: 35,
//   },
//   {
//     name: "Product Name 2",
//     DateTime: "12 Jan 2025 at 10:23pm",
//     quantity: "3102gm",
//     value: 20,
//   },
//   {
//     name: "Product Name 3",
//     DateTime: "12 Jan 2025 at 10:23pm",
//     quantity: "113kg",
//     value: 25,
//   },
//   {
//     name: "Product Name 4",
//     DateTime: "12 Jan 2025 at 10:23pm",
//     quantity: "2153kg",
//     value: 15,
//   },
//   {
//     name: "Product Name 5",
//     DateTime: "12 Jan 2025 at 10:23pm",
//     quantity: "6140gm",
//     value: 5,
//   },
// ];

// // Prepare data for chart series and labels
// const oapdeseries = oapdeprodData.map((oapdeprod) => oapdeprod.value);
// const oapdelabels = oapdeprodData.map(
//   (oapdeprod) =>
//     `${oapdeprod.name} (${oapdeprod.DateTime}, ${oapdeprod.quantity})`
// );
// var oapdeoptions = {
//   chart: {
//     type: "donut",
//     height: 350,
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: oapdeseries,
//   labels: oapdelabels,
//   colors: ["#697FF4", "#4FB2F9", "#7EEC94", "#F9C06C", "#FD7C34"],
//   plotOptions: {
//     pie: {
//       donut: {
//         size: "65%",
//         labels: {
//           show: false, // Hides the total/cancellation title in the center
//         },
//       },
//     },
//   },
//   dataLabels: {
//     enabled: false,
//   },
//   tooltip: {
//     custom: function ({ oapdeseries, seriesIndex, w }) {
//       const oapdeprod = oapdeprodData[seriesIndex];
//       return `
//                   <div style="
//                       padding: 8px;
//                       font-size: 15px;
//                       line-height: 1.5; color:#969696;
//                       background: #F0F1F3; font-weight:600;
//                       border-radius: 4px;
//                       box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
//                   ">
//                       ${oapdeprod.name}<br>
//                       ${oapdeprod.DateTime}<br>
//                       ${oapdeprod.quantity}
//                   </div>
//               `;
//     },
//   },
//   legend: {
//     show: false,
//   },
// };
// var oapde = new ApexCharts(document.querySelector("#oapde"), oapdeoptions);
// oapde.render();
// // Generate the custom legend as a table
// const oapdelegendTable = document.getElementById("oapdelegendTable");
// oapdeprodData.forEach((oapdeprod) => {
//   const row = document.createElement("tr");
//   row.innerHTML = `
//           <td>${oapdeprod.name}</td>
//           <td>${oapdeprod.DateTime}</td>
//           <td>${oapdeprod.quantity}</td>
//       `;
//   oapdelegendTable.appendChild(row);
// });

// //oaipdcharttoday
// var oaipdcharttodayoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["Today", "Yesterday"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["Today", "Yesterday"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var oaipdcharttoday = new ApexCharts(
//   document.querySelector("#oaipdcharttoday"),
//   oaipdcharttodayoptions
// );
// oaipdcharttoday.render();
// //oaipdcharttm
// var oaipdcharttmoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["This Month", "Last Month"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["This Month", "Last Month"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var oaipdcharttm = new ApexCharts(
//   document.querySelector("#oaipdcharttm"),
//   oaipdcharttmoptions
// );
// oaipdcharttm.render();
// //oaipdchartlm
// var oaipdchartlmoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["Last Month", "November 2024"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["Last Month", "November 2024"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var oaipdchartlm = new ApexCharts(
//   document.querySelector("#oaipdchartlm"),
//   oaipdchartlmoptions
// );
// oaipdchartlm.render();

// //oaipde
// // Data for the chart
// const oaipdeprodData = [
//   {
//     name: "Product Name 11",
//     DateTime: "16 Jan 2025 at 10:23pm",
//     quantity: "25kg",
//     value: 30,
//   },
//   {
//     name: "Product Name 12",
//     DateTime: "16 Jan 2025 at 10:23pm",
//     quantity: "31gm",
//     value: 18,
//   },
//   {
//     name: "Product Name 13",
//     DateTime: "16 Jan 2025 at 10:23pm",
//     quantity: "13kg",
//     value: 30,
//   },
//   {
//     name: "Product Name 14",
//     DateTime: "16 Jan 2025 at 10:23pm",
//     quantity: "21kg",
//     value: 12,
//   },
//   {
//     name: "Product Name 15",
//     DateTime: "16 Jan 2025 at 10:23pm",
//     quantity: "43gm",
//     value: 10,
//   },
// ];

// // Prepare data for chart series and labels
// const oaipdeseries = oaipdeprodData.map((oaipdeprod) => oaipdeprod.value);
// const oaipdelabels = oaipdeprodData.map(
//   (oaipdeprod) =>
//     `${oaipdeprod.name} (${oaipdeprod.DateTime}, ${oaipdeprod.quantity})`
// );
// var oaipdeoptions = {
//   chart: {
//     type: "donut",
//     height: 350,
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: oaipdeseries,
//   labels: oaipdelabels,
//   colors: ["#697FF4", "#4FB2F9", "#7EEC94", "#F9C06C", "#FD7C34"],
//   plotOptions: {
//     pie: {
//       donut: {
//         size: "65%",
//         labels: {
//           show: false, // Hides the total/cancellation title in the center
//         },
//       },
//     },
//   },
//   dataLabels: {
//     enabled: false,
//   },
//   tooltip: {
//     custom: function ({ oaipdeseries, seriesIndex, w }) {
//       const oaipdeprod = oaipdeprodData[seriesIndex];
//       return `
//                   <div style="
//                       padding: 8px;
//                       font-size: 15px;
//                       line-height: 1.5; color:#969696;
//                       background: #F0F1F3; font-weight:600;
//                       border-radius: 4px;
//                       box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
//                   ">
//                       ${oaipdeprod.name}<br>
//                       ${oaipdeprod.DateTime}<br>
//                       ${oaipdeprod.quantity}
//                   </div>
//               `;
//     },
//   },
//   legend: {
//     show: false,
//   },
// };
// var oaipde = new ApexCharts(document.querySelector("#oaipde"), oaipdeoptions);
// oaipde.render();
// // Generate the custom legend as a table
// const oaipdelegendTable = document.getElementById("oaipdelegendTable");
// oaipdeprodData.forEach((oaipdeprod) => {
//   const row = document.createElement("tr");
//   row.innerHTML = `
//           <td>${oaipdeprod.name}</td>
//           <td>${oaipdeprod.DateTime}</td>
//           <td>${oaipdeprod.quantity}</td>
//       `;
//   oaipdelegendTable.appendChild(row);
// });

// //oacdcharttoday
// var oacdcharttodayoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["Today", "Yesterday"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["Today", "Yesterday"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var oacdcharttoday = new ApexCharts(
//   document.querySelector("#oacdcharttoday"),
//   oacdcharttodayoptions
// );
// oacdcharttoday.render();
// //oacdcharttm
// var oacdcharttmoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["This Month", "Last Month"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["This Month", "Last Month"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var oacdcharttm = new ApexCharts(
//   document.querySelector("#oacdcharttm"),
//   oacdcharttmoptions
// );
// oacdcharttm.render();
// //oacdchartlm
// var oacdchartlmoptions = {
//   chart: {
//     type: "bar",
//     width: "100%",
//     height: 260, // Increased height to allow space for legend
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: [
//     {
//       data: [1100, 800],
//     },
//   ],
//   labels: ["Last Month", "November 2024"],
//   colors: ["#0066FF", "#FF9800"],
//   plotOptions: {
//     bar: {
//       columnWidth: "45%",
//       distributed: true,
//       dataLabels: {
//         position: "top", // Position the labels on top of the bars
//       },
//       borderRadius: 4, // Add rounded corners to the top of the bars
//       borderRadiusApplication: "end", // Apply the radius only to the top edges
//     },
//   },
//   dataLabels: {
//     enabled: true,
//     offsetY: -20, // Move the labels above the bars
//     style: {
//       fontSize: "12px",
//       fontWeight: "700",
//       colors: ["#0066FF", "#FF9800"], // Customize label color
//     },
//   },
//   markers: {
//     size: 6,
//   },
//   yaxis: {
//     labels: {
//       show: true,
//     },
//     min: 0,
//     max: 1200,
//   },
//   xaxis: {
//     categories: ["Last Month", "November 2024"],
//     labels: {
//       show: true,
//     },
//   },
//   grid: {
//     show: true,
//     borderColor: "#C2C6CE",
//     strokeDashArray: 2,
//   },
//   legend: {
//     show: false,
//   },
//   tooltip: {
//     y: {
//       title: {
//         formatter: (seriesName) => "Delivered:",
//       },
//     },
//   },
// };
// var oacdchartlm = new ApexCharts(
//   document.querySelector("#oacdchartlm"),
//   oacdchartlmoptions
// );
// oacdchartlm.render();

// //oacde
// // Data for the chart
// const oacdeprodData = [
//   {
//     name: "Product Name 21",
//     DateTime: "10 Jan 2025 at 10:23pm",
//     quantity: "5kg",
//     value: 20,
//   },
//   {
//     name: "Product Name 22",
//     DateTime: "10 Jan 2025 at 10:23pm",
//     quantity: "1gm",
//     value: 28,
//   },
//   {
//     name: "Product Name 23",
//     DateTime: "10 Jan 2025 at 10:23pm",
//     quantity: "3kg",
//     value: 10,
//   },
//   {
//     name: "Product Name 24",
//     DateTime: "10 Jan 2025 at 10:23pm",
//     quantity: "1kg",
//     value: 37,
//   },
//   {
//     name: "Product Name 25",
//     DateTime: "10 Jan 2025 at 10:23pm",
//     quantity: "3gm",
//     value: 5,
//   },
// ];

// // Prepare data for chart series and labels
// const oacdeseries = oacdeprodData.map((oacdeprod) => oacdeprod.value);
// const oacdelabels = oacdeprodData.map(
//   (oacdeprod) =>
//     `${oacdeprod.name} (${oacdeprod.DateTime}, ${oacdeprod.quantity})`
// );
// var oacdeoptions = {
//   chart: {
//     type: "donut",
//     height: 350,
//     toolbar: {
//       show: false, // Disable the toolbar
//     },
//   },
//   fill: {
//     opacity: 1,
//   },
//   series: oacdeseries,
//   labels: oacdelabels,
//   colors: ["#697FF4", "#4FB2F9", "#7EEC94", "#F9C06C", "#FD7C34"],
//   plotOptions: {
//     pie: {
//       donut: {
//         size: "65%",
//         labels: {
//           show: false, // Hides the total/cancellation title in the center
//         },
//       },
//     },
//   },
//   dataLabels: {
//     enabled: false,
//   },
//   tooltip: {
//     custom: function ({ oacdeseries, seriesIndex, w }) {
//       const oacdeprod = oacdeprodData[seriesIndex];
//       return `
//                   <div style="
//                       padding: 8px;
//                       font-size: 15px;
//                       line-height: 1.5; color:#969696;
//                       background: #F0F1F3; font-weight:600;
//                       border-radius: 4px;
//                       box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
//                   ">
//                       ${oacdeprod.name}<br>
//                       ${oacdeprod.DateTime}<br>
//                       ${oacdeprod.quantity}
//                   </div>
//               `;
//     },
//   },
//   legend: {
//     show: false,
//   },
// };
// var oacde = new ApexCharts(document.querySelector("#oacde"), oacdeoptions);
// oacde.render();
// // Generate the custom legend as a table
// const oacdelegendTable = document.getElementById("oacdelegendTable");
// oacdeprodData.forEach((oacdeprod) => {
//   const row = document.createElement("tr");
//   row.innerHTML = `
//           <td>${oacdeprod.name}</td>
//           <td>${oacdeprod.DateTime}</td>
//           <td>${oacdeprod.quantity}</td>
//       `;
//   oacdelegendTable.appendChild(row);
// });

$(document).on("click", ".ado-driver-item", function () {
  if ($(this).find(".ado-driver-check").is(":checked")) {
    $(this)
      .find(".ado-driver-select-btn")
      .html("<i class='fas fa-check me-1'></i> Selected");
  } else {
    $(this).find(".ado-driver-select-btn").html("Select");
  }
});
