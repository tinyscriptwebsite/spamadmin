var orderTable = new DataTable("#ad-to-table", {
  responsive: true,
  lengthChange: false,
  info: true,
  pageLength: 7,
  language: {
    info: "Showing _START_-_END_ from _TOTAL_",
  },
  columnDefs: [
    { width: "10%", targets: 2 },
    { targets: -1, orderable: false },
    // { width: "17%", targets: 1 },
    // { width: "15%", targets: 2 },
    // { width: "15%", targets: 3 },
    // { responsivePriority: 1, targets: 0 },
    // { responsivePriority: 2, targets: 3 }
  ],
  order: [], // Disable initial sorting
});
$("#to-search").on("keyup", function () {
  var searchValue = $(this).val();
  orderTable.search(searchValue).draw();
});
$(document).on("click", ".to-activity-filter-btn", function () {
  var status = $(this).text().trim(); // Ensure no extra spaces
  $(".to-activity-filter-btn").removeClass("active");
  $(this).addClass("active");
  if (status === "All") {
    orderTable.column(-2).search("").draw();
  } else {
    // Use regex search to match exact status ignoring case or extra spaces
    orderTable
      .column(-2)
      .search("^" + status + "$", true, false)
      .draw();
  }
});
// $(document).on("click", ".co-actions-nav", function () {
//   $(this).siblings(".co-actions").show();
//   $(this).hide();
// });
// $(document).on("click", ".co-actions-closer", function () {
//   $(this).parents(".co-actions").siblings(".co-actions-nav").show();
//   $(this).parents(".co-actions").hide();
// });
// $(document).on("click", ".inv-editor-opener", function (event) {
//   event.stopPropagation();
//   $(".crm-right-area").addClass("overflow-hidden");
//   $(".inv-editor-slider").addClass("active");
//   $("body").append("<div class='backdrop'></div>");
// });
// $(document).on("click", ".inv-editor-closer", function () {
//   $(".crm-right-area").removeClass("overflow-hidden");
//   $(".inv-editor-slider").removeClass("active");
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
//   if (!$(event.target).closest(".di-slider,.charts-slider-1").length) {
//     $(".di-closer,.charts-closer").trigger("click");
//   }
// });
// $(document).on("click", ".d-stat-pills .nav-link", function () {
//   var navlinkText = $(this).text();
//   $(this)
//     .parents(".charts-slider-1")
//     .find("#charts-title-1-period")
//     .text(navlinkText);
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

// // //dcharttoday
// // var dcharttodayoptions = {
// //   chart: {
// //     type: "bar",
// //     width: "100%",
// //     height: 260, // Increased height to allow space for legend
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: [
// //     {
// //       data: [1100, 800],
// //     },
// //   ],
// //   labels: ["Today", "Yesterday"],
// //   colors: ["#0066FF", "#FF9800"],
// //   plotOptions: {
// //     bar: {
// //       columnWidth: "45%",
// //       distributed: true,
// //       dataLabels: {
// //         position: "top", // Position the labels on top of the bars
// //       },
// //       borderRadius: 4, // Add rounded corners to the top of the bars
// //       borderRadiusApplication: "end", // Apply the radius only to the top edges
// //     },
// //   },
// //   dataLabels: {
// //     enabled: true,
// //     offsetY: -20, // Move the labels above the bars
// //     style: {
// //       fontSize: "12px",
// //       fontWeight: "700",
// //       colors: ["#0066FF", "#FF9800"], // Customize label color
// //     },
// //   },
// //   markers: {
// //     size: 6,
// //   },
// //   yaxis: {
// //     labels: {
// //       show: true,
// //     },
// //     min: 0,
// //     max: 1200,
// //   },
// //   xaxis: {
// //     categories: ["Today", "Yesterday"],
// //     labels: {
// //       show: true,
// //     },
// //   },
// //   grid: {
// //     show: true,
// //     borderColor: "#C2C6CE",
// //     strokeDashArray: 2,
// //   },
// //   legend: {
// //     show: false,
// //   },
// //   tooltip: {
// //     y: {
// //       title: {
// //         formatter: (seriesName) => "Delivered:",
// //       },
// //     },
// //   },
// // };
// // var dcharttoday = new ApexCharts(
// //   document.querySelector("#dcharttoday"),
// //   dcharttodayoptions
// // );
// // dcharttoday.render();
// // //dcharttm
// // var dcharttmoptions = {
// //   chart: {
// //     type: "bar",
// //     width: "100%",
// //     height: 260, // Increased height to allow space for legend
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: [
// //     {
// //       data: [1100, 800],
// //     },
// //   ],
// //   labels: ["This Month", "Last Month"],
// //   colors: ["#0066FF", "#FF9800"],
// //   plotOptions: {
// //     bar: {
// //       columnWidth: "45%",
// //       distributed: true,
// //       dataLabels: {
// //         position: "top", // Position the labels on top of the bars
// //       },
// //       borderRadius: 4, // Add rounded corners to the top of the bars
// //       borderRadiusApplication: "end", // Apply the radius only to the top edges
// //     },
// //   },
// //   dataLabels: {
// //     enabled: true,
// //     offsetY: -20, // Move the labels above the bars
// //     style: {
// //       fontSize: "12px",
// //       fontWeight: "700",
// //       colors: ["#0066FF", "#FF9800"], // Customize label color
// //     },
// //   },
// //   markers: {
// //     size: 6,
// //   },
// //   yaxis: {
// //     labels: {
// //       show: true,
// //     },
// //     min: 0,
// //     max: 1200,
// //   },
// //   xaxis: {
// //     categories: ["This Month", "Last Month"],
// //     labels: {
// //       show: true,
// //     },
// //   },
// //   grid: {
// //     show: true,
// //     borderColor: "#C2C6CE",
// //     strokeDashArray: 2,
// //   },
// //   legend: {
// //     show: false,
// //   },
// //   tooltip: {
// //     y: {
// //       title: {
// //         formatter: (seriesName) => "Delivered:",
// //       },
// //     },
// //   },
// // };
// // var dcharttm = new ApexCharts(
// //   document.querySelector("#dcharttm"),
// //   dcharttmoptions
// // );
// // dcharttm.render();
// // //dchartlm
// // var dchartlmoptions = {
// //   chart: {
// //     type: "bar",
// //     width: "100%",
// //     height: 260, // Increased height to allow space for legend
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: [
// //     {
// //       data: [1100, 800],
// //     },
// //   ],
// //   labels: ["Last Month", "November 2024"],
// //   colors: ["#0066FF", "#FF9800"],
// //   plotOptions: {
// //     bar: {
// //       columnWidth: "45%",
// //       distributed: true,
// //       dataLabels: {
// //         position: "top", // Position the labels on top of the bars
// //       },
// //       borderRadius: 4, // Add rounded corners to the top of the bars
// //       borderRadiusApplication: "end", // Apply the radius only to the top edges
// //     },
// //   },
// //   dataLabels: {
// //     enabled: true,
// //     offsetY: -20, // Move the labels above the bars
// //     style: {
// //       fontSize: "12px",
// //       fontWeight: "700",
// //       colors: ["#0066FF", "#FF9800"], // Customize label color
// //     },
// //   },
// //   markers: {
// //     size: 6,
// //   },
// //   yaxis: {
// //     labels: {
// //       show: true,
// //     },
// //     min: 0,
// //     max: 1200,
// //   },
// //   xaxis: {
// //     categories: ["Last Month", "November 2024"],
// //     labels: {
// //       show: true,
// //     },
// //   },
// //   grid: {
// //     show: true,
// //     borderColor: "#C2C6CE",
// //     strokeDashArray: 2,
// //   },
// //   legend: {
// //     show: false,
// //   },
// //   tooltip: {
// //     y: {
// //       title: {
// //         formatter: (seriesName) => "Delivered:",
// //       },
// //     },
// //   },
// // };
// // var dchartlm = new ApexCharts(
// //   document.querySelector("#dchartlm"),
// //   dchartlmoptions
// // );
// // dchartlm.render();

// // //oade
// // // Data for the chart
// // const clientData = [
// //   {
// //     name: "Client Name 1",
// //     DateTime: "15 Jan 2025 at 10:23pm",
// //     quantity: "20kg",
// //     value: 35,
// //   },
// //   {
// //     name: "Client Name 2",
// //     DateTime: "15 Jan 2025 at 10:23pm",
// //     quantity: "302gm",
// //     value: 20,
// //   },
// //   {
// //     name: "Client Name 3",
// //     DateTime: "15 Jan 2025 at 10:23pm",
// //     quantity: "13kg",
// //     value: 25,
// //   },
// //   {
// //     name: "Client Name 4",
// //     DateTime: "15 Jan 2025 at 10:23pm",
// //     quantity: "253kg",
// //     value: 15,
// //   },
// //   {
// //     name: "Client Name 5",
// //     DateTime: "15 Jan 2025 at 10:23pm",
// //     quantity: "640gm",
// //     value: 5,
// //   },
// // ];

// // // Prepare data for chart series and labels
// // const series = clientData.map((client) => client.value);
// // const labels = clientData.map(
// //   (client) => `${client.name} (${client.DateTime}, ${client.quantity})`
// // );
// // var oadeoptions = {
// //   chart: {
// //     type: "donut",
// //     height: 350,
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: series,
// //   labels: labels,
// //   colors: ["#697FF4", "#4FB2F9", "#7EEC94", "#F9C06C", "#FD7C34"],
// //   plotOptions: {
// //     pie: {
// //       donut: {
// //         size: "65%",
// //         labels: {
// //           show: false, // Hides the total/cancellation title in the center
// //         },
// //       },
// //     },
// //   },
// //   dataLabels: {
// //     enabled: false,
// //   },
// //   tooltip: {
// //     custom: function ({ series, seriesIndex, w }) {
// //       const client = clientData[seriesIndex];
// //       return `
// //                         <div style="
// //                             padding: 8px; 
// //                             font-size: 15px; 
// //                             line-height: 1.5; color:#969696;
// //                             background: #F0F1F3; font-weight:600;
// //                             border-radius: 4px;
// //                             box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
// //                         ">
// //                             ${client.name}<br>
// //                             ${client.DateTime}<br>
// //                             ${client.quantity}
// //                         </div>
// //                     `;
// //     },
// //   },
// //   legend: {
// //     show: false,
// //   },
// // };
// // var oade = new ApexCharts(document.querySelector("#oade"), oadeoptions);
// // oade.render();
// // // Generate the custom legend as a table
// // const legendTable = document.getElementById("legendTable");
// // clientData.forEach((client) => {
// //   const row = document.createElement("tr");
// //   row.innerHTML = `
// //                 <td>${client.name}</td>
// //                 <td>${client.DateTime}</td>
// //                 <td>${client.quantity}</td>
// //             `;
// //   legendTable.appendChild(row);
// // });

// // //oapdcharttoday
// // var oapdcharttodayoptions = {
// //   chart: {
// //     type: "bar",
// //     width: "100%",
// //     height: 260, // Increased height to allow space for legend
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: [
// //     {
// //       data: [1100, 800],
// //     },
// //   ],
// //   labels: ["Today", "Yesterday"],
// //   colors: ["#0066FF", "#FF9800"],
// //   plotOptions: {
// //     bar: {
// //       columnWidth: "45%",
// //       distributed: true,
// //       dataLabels: {
// //         position: "top", // Position the labels on top of the bars
// //       },
// //       borderRadius: 4, // Add rounded corners to the top of the bars
// //       borderRadiusApplication: "end", // Apply the radius only to the top edges
// //     },
// //   },
// //   dataLabels: {
// //     enabled: true,
// //     offsetY: -20, // Move the labels above the bars
// //     style: {
// //       fontSize: "12px",
// //       fontWeight: "700",
// //       colors: ["#0066FF", "#FF9800"], // Customize label color
// //     },
// //   },
// //   markers: {
// //     size: 6,
// //   },
// //   yaxis: {
// //     labels: {
// //       show: true,
// //     },
// //     min: 0,
// //     max: 1200,
// //   },
// //   xaxis: {
// //     categories: ["Today", "Yesterday"],
// //     labels: {
// //       show: true,
// //     },
// //   },
// //   grid: {
// //     show: true,
// //     borderColor: "#C2C6CE",
// //     strokeDashArray: 2,
// //   },
// //   legend: {
// //     show: false,
// //   },
// //   tooltip: {
// //     y: {
// //       title: {
// //         formatter: (seriesName) => "Delivered:",
// //       },
// //     },
// //   },
// // };
// // var oapdcharttoday = new ApexCharts(
// //   document.querySelector("#oapdcharttoday"),
// //   oapdcharttodayoptions
// // );
// // oapdcharttoday.render();
// // //oapdcharttm
// // var oapdcharttmoptions = {
// //   chart: {
// //     type: "bar",
// //     width: "100%",
// //     height: 260, // Increased height to allow space for legend
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: [
// //     {
// //       data: [1100, 800],
// //     },
// //   ],
// //   labels: ["This Month", "Last Month"],
// //   colors: ["#0066FF", "#FF9800"],
// //   plotOptions: {
// //     bar: {
// //       columnWidth: "45%",
// //       distributed: true,
// //       dataLabels: {
// //         position: "top", // Position the labels on top of the bars
// //       },
// //       borderRadius: 4, // Add rounded corners to the top of the bars
// //       borderRadiusApplication: "end", // Apply the radius only to the top edges
// //     },
// //   },
// //   dataLabels: {
// //     enabled: true,
// //     offsetY: -20, // Move the labels above the bars
// //     style: {
// //       fontSize: "12px",
// //       fontWeight: "700",
// //       colors: ["#0066FF", "#FF9800"], // Customize label color
// //     },
// //   },
// //   markers: {
// //     size: 6,
// //   },
// //   yaxis: {
// //     labels: {
// //       show: true,
// //     },
// //     min: 0,
// //     max: 1200,
// //   },
// //   xaxis: {
// //     categories: ["This Month", "Last Month"],
// //     labels: {
// //       show: true,
// //     },
// //   },
// //   grid: {
// //     show: true,
// //     borderColor: "#C2C6CE",
// //     strokeDashArray: 2,
// //   },
// //   legend: {
// //     show: false,
// //   },
// //   tooltip: {
// //     y: {
// //       title: {
// //         formatter: (seriesName) => "Delivered:",
// //       },
// //     },
// //   },
// // };
// // var oapdcharttm = new ApexCharts(
// //   document.querySelector("#oapdcharttm"),
// //   oapdcharttmoptions
// // );
// // oapdcharttm.render();
// // //oapdchartlm
// // var oapdchartlmoptions = {
// //   chart: {
// //     type: "bar",
// //     width: "100%",
// //     height: 260, // Increased height to allow space for legend
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: [
// //     {
// //       data: [1100, 800],
// //     },
// //   ],
// //   labels: ["Last Month", "November 2024"],
// //   colors: ["#0066FF", "#FF9800"],
// //   plotOptions: {
// //     bar: {
// //       columnWidth: "45%",
// //       distributed: true,
// //       dataLabels: {
// //         position: "top", // Position the labels on top of the bars
// //       },
// //       borderRadius: 4, // Add rounded corners to the top of the bars
// //       borderRadiusApplication: "end", // Apply the radius only to the top edges
// //     },
// //   },
// //   dataLabels: {
// //     enabled: true,
// //     offsetY: -20, // Move the labels above the bars
// //     style: {
// //       fontSize: "12px",
// //       fontWeight: "700",
// //       colors: ["#0066FF", "#FF9800"], // Customize label color
// //     },
// //   },
// //   markers: {
// //     size: 6,
// //   },
// //   yaxis: {
// //     labels: {
// //       show: true,
// //     },
// //     min: 0,
// //     max: 1200,
// //   },
// //   xaxis: {
// //     categories: ["Last Month", "November 2024"],
// //     labels: {
// //       show: true,
// //     },
// //   },
// //   grid: {
// //     show: true,
// //     borderColor: "#C2C6CE",
// //     strokeDashArray: 2,
// //   },
// //   legend: {
// //     show: false,
// //   },
// //   tooltip: {
// //     y: {
// //       title: {
// //         formatter: (seriesName) => "Delivered:",
// //       },
// //     },
// //   },
// // };
// // var oapdchartlm = new ApexCharts(
// //   document.querySelector("#oapdchartlm"),
// //   oapdchartlmoptions
// // );
// // oapdchartlm.render();

// // //oapde
// // // Data for the chart
// // const oapdeclientData = [
// //   {
// //     name: "Client Name 1",
// //     DateTime: "12 Jan 2025 at 10:23pm",
// //     quantity: "120kg",
// //     value: 35,
// //   },
// //   {
// //     name: "Client Name 2",
// //     DateTime: "12 Jan 2025 at 10:23pm",
// //     quantity: "3102gm",
// //     value: 20,
// //   },
// //   {
// //     name: "Client Name 3",
// //     DateTime: "12 Jan 2025 at 10:23pm",
// //     quantity: "113kg",
// //     value: 25,
// //   },
// //   {
// //     name: "Client Name 4",
// //     DateTime: "12 Jan 2025 at 10:23pm",
// //     quantity: "2153kg",
// //     value: 15,
// //   },
// //   {
// //     name: "Client Name 5",
// //     DateTime: "12 Jan 2025 at 10:23pm",
// //     quantity: "6140gm",
// //     value: 5,
// //   },
// // ];

// // // Prepare data for chart series and labels
// // const oapdeseries = oapdeclientData.map((oapdeclient) => oapdeclient.value);
// // const oapdelabels = oapdeclientData.map(
// //   (oapdeclient) =>
// //     `${oapdeclient.name} (${oapdeclient.DateTime}, ${oapdeclient.quantity})`
// // );
// // var oapdeoptions = {
// //   chart: {
// //     type: "donut",
// //     height: 350,
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: oapdeseries,
// //   labels: oapdelabels,
// //   colors: ["#697FF4", "#4FB2F9", "#7EEC94", "#F9C06C", "#FD7C34"],
// //   plotOptions: {
// //     pie: {
// //       donut: {
// //         size: "65%",
// //         labels: {
// //           show: false, // Hides the total/cancellation title in the center
// //         },
// //       },
// //     },
// //   },
// //   dataLabels: {
// //     enabled: false,
// //   },
// //   tooltip: {
// //     custom: function ({ oapdeseries, seriesIndex, w }) {
// //       const oapdeclient = oapdeclientData[seriesIndex];
// //       return `
// //                         <div style="
// //                             padding: 8px; 
// //                             font-size: 15px; 
// //                             line-height: 1.5; color:#969696;
// //                             background: #F0F1F3; font-weight:600;
// //                             border-radius: 4px;
// //                             box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
// //                         ">
// //                             ${oapdeclient.name}<br>
// //                             ${oapdeclient.DateTime}<br>
// //                             ${oapdeclient.quantity}
// //                         </div>
// //                     `;
// //     },
// //   },
// //   legend: {
// //     show: false,
// //   },
// // };
// // var oapde = new ApexCharts(document.querySelector("#oapde"), oapdeoptions);
// // oapde.render();
// // // Generate the custom legend as a table
// // const oapdelegendTable = document.getElementById("oapdelegendTable");
// // oapdeclientData.forEach((oapdeclient) => {
// //   const row = document.createElement("tr");
// //   row.innerHTML = `
// //                 <td>${oapdeclient.name}</td>
// //                 <td>${oapdeclient.DateTime}</td>
// //                 <td>${oapdeclient.quantity}</td>
// //             `;
// //   oapdelegendTable.appendChild(row);
// // });

// // //oaipdcharttoday
// // var oaipdcharttodayoptions = {
// //   chart: {
// //     type: "bar",
// //     width: "100%",
// //     height: 260, // Increased height to allow space for legend
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: [
// //     {
// //       data: [1100, 800],
// //     },
// //   ],
// //   labels: ["Today", "Yesterday"],
// //   colors: ["#0066FF", "#FF9800"],
// //   plotOptions: {
// //     bar: {
// //       columnWidth: "45%",
// //       distributed: true,
// //       dataLabels: {
// //         position: "top", // Position the labels on top of the bars
// //       },
// //       borderRadius: 4, // Add rounded corners to the top of the bars
// //       borderRadiusApplication: "end", // Apply the radius only to the top edges
// //     },
// //   },
// //   dataLabels: {
// //     enabled: true,
// //     offsetY: -20, // Move the labels above the bars
// //     style: {
// //       fontSize: "12px",
// //       fontWeight: "700",
// //       colors: ["#0066FF", "#FF9800"], // Customize label color
// //     },
// //   },
// //   markers: {
// //     size: 6,
// //   },
// //   yaxis: {
// //     labels: {
// //       show: true,
// //     },
// //     min: 0,
// //     max: 1200,
// //   },
// //   xaxis: {
// //     categories: ["Today", "Yesterday"],
// //     labels: {
// //       show: true,
// //     },
// //   },
// //   grid: {
// //     show: true,
// //     borderColor: "#C2C6CE",
// //     strokeDashArray: 2,
// //   },
// //   legend: {
// //     show: false,
// //   },
// //   tooltip: {
// //     y: {
// //       title: {
// //         formatter: (seriesName) => "Delivered:",
// //       },
// //     },
// //   },
// // };
// // var oaipdcharttoday = new ApexCharts(
// //   document.querySelector("#oaipdcharttoday"),
// //   oaipdcharttodayoptions
// // );
// // oaipdcharttoday.render();
// // //oaipdcharttm
// // var oaipdcharttmoptions = {
// //   chart: {
// //     type: "bar",
// //     width: "100%",
// //     height: 260, // Increased height to allow space for legend
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: [
// //     {
// //       data: [1100, 800],
// //     },
// //   ],
// //   labels: ["This Month", "Last Month"],
// //   colors: ["#0066FF", "#FF9800"],
// //   plotOptions: {
// //     bar: {
// //       columnWidth: "45%",
// //       distributed: true,
// //       dataLabels: {
// //         position: "top", // Position the labels on top of the bars
// //       },
// //       borderRadius: 4, // Add rounded corners to the top of the bars
// //       borderRadiusApplication: "end", // Apply the radius only to the top edges
// //     },
// //   },
// //   dataLabels: {
// //     enabled: true,
// //     offsetY: -20, // Move the labels above the bars
// //     style: {
// //       fontSize: "12px",
// //       fontWeight: "700",
// //       colors: ["#0066FF", "#FF9800"], // Customize label color
// //     },
// //   },
// //   markers: {
// //     size: 6,
// //   },
// //   yaxis: {
// //     labels: {
// //       show: true,
// //     },
// //     min: 0,
// //     max: 1200,
// //   },
// //   xaxis: {
// //     categories: ["This Month", "Last Month"],
// //     labels: {
// //       show: true,
// //     },
// //   },
// //   grid: {
// //     show: true,
// //     borderColor: "#C2C6CE",
// //     strokeDashArray: 2,
// //   },
// //   legend: {
// //     show: false,
// //   },
// //   tooltip: {
// //     y: {
// //       title: {
// //         formatter: (seriesName) => "Delivered:",
// //       },
// //     },
// //   },
// // };
// // var oaipdcharttm = new ApexCharts(
// //   document.querySelector("#oaipdcharttm"),
// //   oaipdcharttmoptions
// // );
// // oaipdcharttm.render();
// // //oaipdchartlm
// // var oaipdchartlmoptions = {
// //   chart: {
// //     type: "bar",
// //     width: "100%",
// //     height: 260, // Increased height to allow space for legend
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: [
// //     {
// //       data: [1100, 800],
// //     },
// //   ],
// //   labels: ["Last Month", "November 2024"],
// //   colors: ["#0066FF", "#FF9800"],
// //   plotOptions: {
// //     bar: {
// //       columnWidth: "45%",
// //       distributed: true,
// //       dataLabels: {
// //         position: "top", // Position the labels on top of the bars
// //       },
// //       borderRadius: 4, // Add rounded corners to the top of the bars
// //       borderRadiusApplication: "end", // Apply the radius only to the top edges
// //     },
// //   },
// //   dataLabels: {
// //     enabled: true,
// //     offsetY: -20, // Move the labels above the bars
// //     style: {
// //       fontSize: "12px",
// //       fontWeight: "700",
// //       colors: ["#0066FF", "#FF9800"], // Customize label color
// //     },
// //   },
// //   markers: {
// //     size: 6,
// //   },
// //   yaxis: {
// //     labels: {
// //       show: true,
// //     },
// //     min: 0,
// //     max: 1200,
// //   },
// //   xaxis: {
// //     categories: ["Last Month", "November 2024"],
// //     labels: {
// //       show: true,
// //     },
// //   },
// //   grid: {
// //     show: true,
// //     borderColor: "#C2C6CE",
// //     strokeDashArray: 2,
// //   },
// //   legend: {
// //     show: false,
// //   },
// //   tooltip: {
// //     y: {
// //       title: {
// //         formatter: (seriesName) => "Delivered:",
// //       },
// //     },
// //   },
// // };
// // var oaipdchartlm = new ApexCharts(
// //   document.querySelector("#oaipdchartlm"),
// //   oaipdchartlmoptions
// // );
// // oaipdchartlm.render();

// // //oaipde
// // // Data for the chart
// // const oaipdeclientData = [
// //   {
// //     name: "Client Name 11",
// //     DateTime: "16 Jan 2025 at 10:23pm",
// //     quantity: "25kg",
// //     value: 30,
// //   },
// //   {
// //     name: "Client Name 12",
// //     DateTime: "16 Jan 2025 at 10:23pm",
// //     quantity: "31gm",
// //     value: 18,
// //   },
// //   {
// //     name: "Client Name 13",
// //     DateTime: "16 Jan 2025 at 10:23pm",
// //     quantity: "13kg",
// //     value: 30,
// //   },
// //   {
// //     name: "Client Name 14",
// //     DateTime: "16 Jan 2025 at 10:23pm",
// //     quantity: "21kg",
// //     value: 12,
// //   },
// //   {
// //     name: "Client Name 15",
// //     DateTime: "16 Jan 2025 at 10:23pm",
// //     quantity: "43gm",
// //     value: 10,
// //   },
// // ];

// // // Prepare data for chart series and labels
// // const oaipdeseries = oaipdeclientData.map((oaipdeclient) => oaipdeclient.value);
// // const oaipdelabels = oaipdeclientData.map(
// //   (oaipdeclient) =>
// //     `${oaipdeclient.name} (${oaipdeclient.DateTime}, ${oaipdeclient.quantity})`
// // );
// // var oaipdeoptions = {
// //   chart: {
// //     type: "donut",
// //     height: 350,
// //     toolbar: {
// //       show: false, // Disable the toolbar
// //     },
// //   },
// //   fill: {
// //     opacity: 1,
// //   },
// //   series: oaipdeseries,
// //   labels: oaipdelabels,
// //   colors: ["#697FF4", "#4FB2F9", "#7EEC94", "#F9C06C", "#FD7C34"],
// //   plotOptions: {
// //     pie: {
// //       donut: {
// //         size: "65%",
// //         labels: {
// //           show: false, // Hides the total/cancellation title in the center
// //         },
// //       },
// //     },
// //   },
// //   dataLabels: {
// //     enabled: false,
// //   },
// //   tooltip: {
// //     custom: function ({ oaipdeseries, seriesIndex, w }) {
// //       const oaipdeclient = oaipdeclientData[seriesIndex];
// //       return `
// //                         <div style="
// //                             padding: 8px; 
// //                             font-size: 15px; 
// //                             line-height: 1.5; color:#969696;
// //                             background: #F0F1F3; font-weight:600;
// //                             border-radius: 4px;
// //                             box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
// //                         ">
// //                             ${oaipdeclient.name}<br>
// //                             ${oaipdeclient.DateTime}<br>
// //                             ${oaipdeclient.quantity}
// //                         </div>
// //                     `;
// //     },
// //   },
// //   legend: {
// //     show: false,
// //   },
// // };
// // var oaipde = new ApexCharts(document.querySelector("#oaipde"), oaipdeoptions);
// // oaipde.render();
// // // Generate the custom legend as a table
// // const oaipdelegendTable = document.getElementById("oaipdelegendTable");
// // oaipdeclientData.forEach((oaipdeclient) => {
// //   const row = document.createElement("tr");
// //   row.innerHTML = `
// //                 <td>${oaipdeclient.name}</td>
// //                 <td>${oaipdeclient.DateTime}</td>
// //                 <td>${oaipdeclient.quantity}</td>
// //             `;
// //   oaipdelegendTable.appendChild(row);
// // });
